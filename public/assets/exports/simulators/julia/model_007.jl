# MODEL-007: Quadratic Integrate-and-Fire (QIF / Theta-Neuron)
# Equations and default parameters of the CORTEXIA browser model.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-GERSTNER-2014. For education and research, not for clinical use.
#
# Usage: include("model_007.jl"); t, Y = simulate()   # columns of Y: V, n_spikes
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (a0_QIF = 0.08, V_c_QIF = -55.0, V_rest_QIF = -65.0, tau_m_QIF = 20.0, R_m_QIF = 100.0, V_peak_QIF = 30.0, V_reset_QIF = -65.0, I_amp = 40.0, t_on = 20.0,)
const INITIAL = Float64[-65, 0]

function derivatives(t, y, p)
    (; a0_QIF, V_c_QIF, V_rest_QIF, tau_m_QIF, R_m_QIF, V_peak_QIF, V_reset_QIF, I_amp, t_on) = p
    V, n_spikes = y
    I_ext = t >= t_on ? I_amp : 0
    return Float64[
        (a0_QIF * (V - V_rest_QIF) * (V - V_c_QIF) + R_m_QIF * I_ext * 0.001) / tau_m_QIF,  # dV/dt
        0,  # dn_spikes/dt
    ]
end

function events!(t, y, p)
    (; a0_QIF, V_c_QIF, V_rest_QIF, tau_m_QIF, R_m_QIF, V_peak_QIF, V_reset_QIF, I_amp, t_on) = p
    V, n_spikes = y
    I_ext = t >= t_on ? I_amp : 0
    if V > V_peak_QIF
        y[1] = V_reset_QIF
        y[2] = n_spikes + 1
    end
    return y
end

function simulate(; T = 1000, dt = 0.05, p = PARAMETERS)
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
