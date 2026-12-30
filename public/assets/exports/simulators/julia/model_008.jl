# MODEL-008: Adaptive Exponential Integrate-and-Fire (AdEx)
# Equations and default parameters of the CORTEXIA browser model.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-BRETTE-GERSTNER-2005, REF-GERSTNER-2014. For education and research, not for clinical use.
#
# Usage: include("model_008.jl"); t, Y = simulate()   # columns of Y: V, w, n_spikes
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (Delta_T_AdEx = 2.0, V_T_AdEx = -50.4, a_AdEx = 4.0, b_AdEx = 80.5, tau_w_AdEx = 144.0, C_m = 281.0, g_L = 30.0, E_L = -70.6, V_reset = -70.6, V_peak = 0.0, I_amp = 1000.0, t_on = 20.0,)
const INITIAL = Float64[-70.6, 0, 0]

function derivatives(t, y, p)
    (; Delta_T_AdEx, V_T_AdEx, a_AdEx, b_AdEx, tau_w_AdEx, C_m, g_L, E_L, V_reset, V_peak, I_amp, t_on) = p
    V, w, n_spikes = y
    I_ext = t >= t_on ? I_amp : 0
    x_raw = (V - V_T_AdEx) / Delta_T_AdEx
    x_cap = x_raw > 20 ? 20 : x_raw
    V_cap = V > V_peak ? V_peak : V
    return Float64[
        (-g_L * (V - E_L) + g_L * Delta_T_AdEx * exp(x_cap) - w + I_ext) / C_m,  # dV/dt
        (a_AdEx * (V_cap - E_L) - w) / tau_w_AdEx,  # dw/dt
        0,  # dn_spikes/dt
    ]
end

function events!(t, y, p)
    (; Delta_T_AdEx, V_T_AdEx, a_AdEx, b_AdEx, tau_w_AdEx, C_m, g_L, E_L, V_reset, V_peak, I_amp, t_on) = p
    V, w, n_spikes = y
    I_ext = t >= t_on ? I_amp : 0
    x_raw = (V - V_T_AdEx) / Delta_T_AdEx
    x_cap = x_raw > 20 ? 20 : x_raw
    V_cap = V > V_peak ? V_peak : V
    if V > V_peak
        y[1] = V_reset
        y[2] = w + b_AdEx
        y[3] = n_spikes + 1
    end
    return y
end

function simulate(; T = 500, dt = 0.01, p = PARAMETERS)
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
