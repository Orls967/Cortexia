# MODEL-006: Conductance-Based Leaky Integrate-and-Fire (COBA-LIF)
# Equations and default parameters of the CORTEXIA browser model. The random spike trains of the app are replaced by their mean input, so the result is deterministic.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-DESTEXHE-1994, REF-GERSTNER-2014. For education and research, not for clinical use.
#
# Usage: include("model_006.jl"); t, Y = simulate()   # columns of Y: V, gE, gI, t_ref_end, n_spikes
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (C_m_COBA = 200.0, g_L_COBA = 10.0, E_L = -70.0, V_th = -50.0, V_reset = -65.0, tau_ref = 2.0, E_E = 0.0, E_I = -75.0, tau_E = 5.0, tau_I = 10.0, w_E = 0.6, w_I = 2.0, rate_E = 3000.0, rate_I = 600.0,)
const INITIAL = Float64[-70, 0, 0, 0, 0]

function derivatives(t, y, p)
    (; C_m_COBA, g_L_COBA, E_L, V_th, V_reset, tau_ref, E_E, E_I, tau_E, tau_I, w_E, w_I, rate_E, rate_I) = p
    V, gE, gI, t_ref_end, n_spikes = y
    rate_V = t < t_ref_end ? 0 : (-g_L_COBA * (V - E_L) - gE * (V - E_E) - gI * (V - E_I)) / C_m_COBA
    return Float64[
        rate_V,  # dV/dt
        -gE / tau_E + w_E * rate_E * 0.001,  # dgE/dt
        -gI / tau_I + w_I * rate_I * 0.001,  # dgI/dt
        0,  # dt_ref_end/dt
        0,  # dn_spikes/dt
    ]
end

function events!(t, y, p)
    (; C_m_COBA, g_L_COBA, E_L, V_th, V_reset, tau_ref, E_E, E_I, tau_E, tau_I, w_E, w_I, rate_E, rate_I) = p
    V, gE, gI, t_ref_end, n_spikes = y
    rate_V = t < t_ref_end ? 0 : (-g_L_COBA * (V - E_L) - gE * (V - E_E) - gI * (V - E_I)) / C_m_COBA
    if V > V_th
        y[1] = V_reset
        y[4] = t + tau_ref
        y[5] = n_spikes + 1
    end
    return y
end

function simulate(; T = 1000, dt = 0.1, p = PARAMETERS)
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
