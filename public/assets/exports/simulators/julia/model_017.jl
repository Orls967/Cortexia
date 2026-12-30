# MODEL-017: Wilson-Cowan Excitatory-Inhibitory Population Model
# Equations and default parameters of the CORTEXIA browser model.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-WILSON-COWAN-1972. For education and research, not for clinical use.
#
# Usage: include("model_017.jl"); t, Y = simulate()   # columns of Y: rE, rI
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (w_EE_WC = 16.0, w_EI_WC = 12.0, w_IE_WC = 15.0, w_II = 3.0, P_ext_WC = 1.25, Q_ext = 0.0, tau_E = 10.0, tau_I = 20.0, a_E = 1.3, theta_E = 4.0, a_I = 2.0, theta_I = 3.7, r_E = 1.0, r_I = 1.0,)
const INITIAL = Float64[0.1, 0.05]

function derivatives(t, y, p)
    (; w_EE_WC, w_EI_WC, w_IE_WC, w_II, P_ext_WC, Q_ext, tau_E, tau_I, a_E, theta_E, a_I, theta_I, r_E, r_I) = p
    rE, rI = y
    S_E = 1 / (1 + exp(-a_E * (w_EE_WC * rE - w_EI_WC * rI + P_ext_WC - theta_E))) - 1 / (1 + exp(a_E * theta_E))
    S_I = 1 / (1 + exp(-a_I * (w_IE_WC * rE - w_II * rI + Q_ext - theta_I))) - 1 / (1 + exp(a_I * theta_I))
    return Float64[
        (-rE + (1 - r_E * rE) * S_E) / tau_E,  # drE/dt
        (-rI + (1 - r_I * rI) * S_I) / tau_I,  # drI/dt
    ]
end

function events!(t, y, p)
    # This model has no discontinuous events.
    return y
end

function simulate(; T = 500, dt = 0.1, p = PARAMETERS)
    n = round(Int, T / dt)
    t = collect(0:n) .* dt
    Y = zeros(n + 1, length(INITIAL))
    y = copy(INITIAL)
    for k in 1:n+1
        events!(t[k] + 1e-9, y, p)
        Y[k, :] .= y
        k1 = derivatives(t[k], y, p)
        k2 = derivatives(t[k] + dt / 2, y .+ dt / 2 .* k1, p)
        k3 = derivatives(t[k] + dt / 2, y .+ dt / 2 .* k2, p)
        k4 = derivatives(t[k] + dt, y .+ dt .* k3, p)
        y = y .+ dt / 6 .* (k1 .+ 2 .* k2 .+ 2 .* k3 .+ k4)
    end
    return t, Y
end
