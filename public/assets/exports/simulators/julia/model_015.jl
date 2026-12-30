# MODEL-015: Electrical Gap-Junction Ohmic Coupling Model
# Equations and default parameters of the CORTEXIA browser model.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-KANDEL-2021. For education and research, not for clinical use.
#
# Usage: include("model_015.jl"); t, Y = simulate()   # columns of Y: V1, V2, t_ref1, t_ref2, n_spikes
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (g_gap = 1.5, I_cell2 = 0.0, C_m = 200.0, g_L = 10.0, E_L = -65.0, Delta_T = 2.0, V_T = -50.0, V_reset = -62.0, tau_ref = 1.0, I_amp = 60.0, t_on = 20.0,)
const INITIAL = Float64[-65, -65, 0, 0, 0]

function derivatives(t, y, p)
    (; g_gap, I_cell2, C_m, g_L, E_L, Delta_T, V_T, V_reset, tau_ref, I_amp, t_on) = p
    V1, V2, t_ref1, t_ref2, n_spikes = y
    I_ext = t >= t_on ? I_amp : 0
    x_raw1 = (V1 - V_T) / Delta_T
    x_cap1 = x_raw1 > 20 ? 20 : x_raw1
    rate_V1 = t < t_ref1 ? 0 : (-g_L * (V1 - E_L) + g_L * Delta_T * exp(x_cap1) + g_gap * (V2 - V1) + I_ext) / C_m
    x_raw2 = (V2 - V_T) / Delta_T
    x_cap2 = x_raw2 > 20 ? 20 : x_raw2
    rate_V2 = t < t_ref2 ? 0 : (-g_L * (V2 - E_L) + g_L * Delta_T * exp(x_cap2) + g_gap * (V1 - V2) + I_cell2) / C_m
    return Float64[
        rate_V1,  # dV1/dt
        rate_V2,  # dV2/dt
        0,  # dt_ref1/dt
        0,  # dt_ref2/dt
        0,  # dn_spikes/dt
    ]
end

function events!(t, y, p)
    (; g_gap, I_cell2, C_m, g_L, E_L, Delta_T, V_T, V_reset, tau_ref, I_amp, t_on) = p
    V1, V2, t_ref1, t_ref2, n_spikes = y
    I_ext = t >= t_on ? I_amp : 0
    x_raw1 = (V1 - V_T) / Delta_T
    x_cap1 = x_raw1 > 20 ? 20 : x_raw1
    rate_V1 = t < t_ref1 ? 0 : (-g_L * (V1 - E_L) + g_L * Delta_T * exp(x_cap1) + g_gap * (V2 - V1) + I_ext) / C_m
    x_raw2 = (V2 - V_T) / Delta_T
    x_cap2 = x_raw2 > 20 ? 20 : x_raw2
    rate_V2 = t < t_ref2 ? 0 : (-g_L * (V2 - E_L) + g_L * Delta_T * exp(x_cap2) + g_gap * (V1 - V2) + I_cell2) / C_m
    if V1 > 0
        y[1] = V_reset
        y[3] = t + tau_ref
        y[5] = n_spikes + 1
    end
    (; g_gap, I_cell2, C_m, g_L, E_L, Delta_T, V_T, V_reset, tau_ref, I_amp, t_on) = p
    V1, V2, t_ref1, t_ref2, n_spikes = y
    I_ext = t >= t_on ? I_amp : 0
    x_raw1 = (V1 - V_T) / Delta_T
    x_cap1 = x_raw1 > 20 ? 20 : x_raw1
    rate_V1 = t < t_ref1 ? 0 : (-g_L * (V1 - E_L) + g_L * Delta_T * exp(x_cap1) + g_gap * (V2 - V1) + I_ext) / C_m
    x_raw2 = (V2 - V_T) / Delta_T
    x_cap2 = x_raw2 > 20 ? 20 : x_raw2
    rate_V2 = t < t_ref2 ? 0 : (-g_L * (V2 - E_L) + g_L * Delta_T * exp(x_cap2) + g_gap * (V1 - V2) + I_cell2) / C_m
    if V2 > 0
        y[2] = V_reset
        y[4] = t + tau_ref
        y[5] = n_spikes + 1
    end
    return y
end

function simulate(; T = 400, dt = 0.05, p = PARAMETERS)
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
