# MODEL-005: Current-Based Leaky Integrate-and-Fire (CUBA-LIF)
# Equations and default parameters of the CORTEXIA browser model.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-ABBOTT-1999, REF-DAYAN-2001. For education and research, not for clinical use.
#
# Usage: include("model_005.jl"); t, Y = simulate()   # columns of Y: V, t_ref_end, n_spikes
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (tau_m_LIF = 20.0, R_m_LIF = 100.0, V_th_LIF = -50.0, V_reset_LIF = -65.0, tau_ref_LIF = 2.0, E_L_LIF = -70.0, I_amp = 300.0, t_on = 20.0,)
const INITIAL = Float64[-70, 0, 0]

function derivatives(t, y, p)
    (; tau_m_LIF, R_m_LIF, V_th_LIF, V_reset_LIF, tau_ref_LIF, E_L_LIF, I_amp, t_on) = p
    V, t_ref_end, n_spikes = y
    I_ext = t >= t_on ? I_amp : 0
    rate_V = t < t_ref_end ? 0 : (E_L_LIF - V + R_m_LIF * I_ext * 0.001) / tau_m_LIF
    return Float64[
        rate_V,  # dV/dt
        0,  # dt_ref_end/dt
        0,  # dn_spikes/dt
    ]
end

function events!(t, y, p)
    (; tau_m_LIF, R_m_LIF, V_th_LIF, V_reset_LIF, tau_ref_LIF, E_L_LIF, I_amp, t_on) = p
    V, t_ref_end, n_spikes = y
    I_ext = t >= t_on ? I_amp : 0
    rate_V = t < t_ref_end ? 0 : (E_L_LIF - V + R_m_LIF * I_ext * 0.001) / tau_m_LIF
    if V > V_th_LIF
        y[1] = V_reset_LIF
        y[2] = t + tau_ref_LIF
        y[3] = n_spikes + 1
    end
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
