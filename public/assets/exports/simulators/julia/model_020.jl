# MODEL-020: Feedforward Spiking Cascade / Synfire Network
# Equations and default parameters of the CORTEXIA browser model. Reduced chain: one representative neuron per layer (4 layers) that receives the mean synchronous volley of the previous layer.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-DAYAN-2001, REF-GERSTNER-2014. For education and research, not for clinical use.
#
# Usage: include("model_020.jl"); t, Y = simulate()   # columns of Y: V1, t_ref1, t_arr1, t_fire1, V2, t_ref2, t_arr2, t_fire2, V3, t_ref3, t_arr3, t_fire3, V4, t_ref4, t_arr4, t_fire4
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (p_ff_SNN = 0.25, J_ff_SNN = 0.4, M_layer = 150.0, bg_mean = 8.0, delay_ff = 1.5, E_L = -70.0, V_th = -55.0, V_reset = -70.0, tau_m = 20.0, tau_ref = 2.0,)
const INITIAL = Float64[-62, 0, 50, -1, -62, 0, 1000000, -1, -62, 0, 1000000, -1, -62, 0, 1000000, -1]

function derivatives(t, y, p)
    (; p_ff_SNN, J_ff_SNN, M_layer, bg_mean, delay_ff, E_L, V_th, V_reset, tau_m, tau_ref) = p
    V1, t_ref1, t_arr1, t_fire1, V2, t_ref2, t_arr2, t_fire2, V3, t_ref3, t_arr3, t_fire3, V4, t_ref4, t_arr4, t_fire4 = y
    volley = p_ff_SNN * M_layer * J_ff_SNN
    rate_V1 = t < t_ref1 ? 0 : (E_L + bg_mean - V1) / tau_m
    rate_V2 = t < t_ref2 ? 0 : (E_L + bg_mean - V2) / tau_m
    rate_V3 = t < t_ref3 ? 0 : (E_L + bg_mean - V3) / tau_m
    rate_V4 = t < t_ref4 ? 0 : (E_L + bg_mean - V4) / tau_m
    return Float64[
        rate_V1,  # dV1/dt
        0,  # dt_ref1/dt
        0,  # dt_arr1/dt
        0,  # dt_fire1/dt
        rate_V2,  # dV2/dt
        0,  # dt_ref2/dt
        0,  # dt_arr2/dt
        0,  # dt_fire2/dt
        rate_V3,  # dV3/dt
        0,  # dt_ref3/dt
        0,  # dt_arr3/dt
        0,  # dt_fire3/dt
        rate_V4,  # dV4/dt
        0,  # dt_ref4/dt
        0,  # dt_arr4/dt
        0,  # dt_fire4/dt
    ]
end

function events!(t, y, p)
    (; p_ff_SNN, J_ff_SNN, M_layer, bg_mean, delay_ff, E_L, V_th, V_reset, tau_m, tau_ref) = p
    V1, t_ref1, t_arr1, t_fire1, V2, t_ref2, t_arr2, t_fire2, V3, t_ref3, t_arr3, t_fire3, V4, t_ref4, t_arr4, t_fire4 = y
    volley = p_ff_SNN * M_layer * J_ff_SNN
    rate_V1 = t < t_ref1 ? 0 : (E_L + bg_mean - V1) / tau_m
    rate_V2 = t < t_ref2 ? 0 : (E_L + bg_mean - V2) / tau_m
    rate_V3 = t < t_ref3 ? 0 : (E_L + bg_mean - V3) / tau_m
    rate_V4 = t < t_ref4 ? 0 : (E_L + bg_mean - V4) / tau_m
    if t >= t_arr1
        y[1] = V1 + volley
        y[3] = 1000000
    end
    (; p_ff_SNN, J_ff_SNN, M_layer, bg_mean, delay_ff, E_L, V_th, V_reset, tau_m, tau_ref) = p
    V1, t_ref1, t_arr1, t_fire1, V2, t_ref2, t_arr2, t_fire2, V3, t_ref3, t_arr3, t_fire3, V4, t_ref4, t_arr4, t_fire4 = y
    volley = p_ff_SNN * M_layer * J_ff_SNN
    rate_V1 = t < t_ref1 ? 0 : (E_L + bg_mean - V1) / tau_m
    rate_V2 = t < t_ref2 ? 0 : (E_L + bg_mean - V2) / tau_m
    rate_V3 = t < t_ref3 ? 0 : (E_L + bg_mean - V3) / tau_m
    rate_V4 = t < t_ref4 ? 0 : (E_L + bg_mean - V4) / tau_m
    if V1 > V_th
        y[1] = V_reset
        y[2] = t + tau_ref
        y[4] = t
        y[7] = t + delay_ff
    end
    (; p_ff_SNN, J_ff_SNN, M_layer, bg_mean, delay_ff, E_L, V_th, V_reset, tau_m, tau_ref) = p
    V1, t_ref1, t_arr1, t_fire1, V2, t_ref2, t_arr2, t_fire2, V3, t_ref3, t_arr3, t_fire3, V4, t_ref4, t_arr4, t_fire4 = y
    volley = p_ff_SNN * M_layer * J_ff_SNN
    rate_V1 = t < t_ref1 ? 0 : (E_L + bg_mean - V1) / tau_m
    rate_V2 = t < t_ref2 ? 0 : (E_L + bg_mean - V2) / tau_m
    rate_V3 = t < t_ref3 ? 0 : (E_L + bg_mean - V3) / tau_m
    rate_V4 = t < t_ref4 ? 0 : (E_L + bg_mean - V4) / tau_m
    if t >= t_arr2
        y[5] = V2 + volley
        y[7] = 1000000
    end
    (; p_ff_SNN, J_ff_SNN, M_layer, bg_mean, delay_ff, E_L, V_th, V_reset, tau_m, tau_ref) = p
    V1, t_ref1, t_arr1, t_fire1, V2, t_ref2, t_arr2, t_fire2, V3, t_ref3, t_arr3, t_fire3, V4, t_ref4, t_arr4, t_fire4 = y
    volley = p_ff_SNN * M_layer * J_ff_SNN
    rate_V1 = t < t_ref1 ? 0 : (E_L + bg_mean - V1) / tau_m
    rate_V2 = t < t_ref2 ? 0 : (E_L + bg_mean - V2) / tau_m
    rate_V3 = t < t_ref3 ? 0 : (E_L + bg_mean - V3) / tau_m
    rate_V4 = t < t_ref4 ? 0 : (E_L + bg_mean - V4) / tau_m
    if V2 > V_th
        y[5] = V_reset
        y[6] = t + tau_ref
        y[8] = t
        y[11] = t + delay_ff
    end
    (; p_ff_SNN, J_ff_SNN, M_layer, bg_mean, delay_ff, E_L, V_th, V_reset, tau_m, tau_ref) = p
    V1, t_ref1, t_arr1, t_fire1, V2, t_ref2, t_arr2, t_fire2, V3, t_ref3, t_arr3, t_fire3, V4, t_ref4, t_arr4, t_fire4 = y
    volley = p_ff_SNN * M_layer * J_ff_SNN
    rate_V1 = t < t_ref1 ? 0 : (E_L + bg_mean - V1) / tau_m
    rate_V2 = t < t_ref2 ? 0 : (E_L + bg_mean - V2) / tau_m
    rate_V3 = t < t_ref3 ? 0 : (E_L + bg_mean - V3) / tau_m
    rate_V4 = t < t_ref4 ? 0 : (E_L + bg_mean - V4) / tau_m
    if t >= t_arr3
        y[9] = V3 + volley
        y[11] = 1000000
    end
    (; p_ff_SNN, J_ff_SNN, M_layer, bg_mean, delay_ff, E_L, V_th, V_reset, tau_m, tau_ref) = p
    V1, t_ref1, t_arr1, t_fire1, V2, t_ref2, t_arr2, t_fire2, V3, t_ref3, t_arr3, t_fire3, V4, t_ref4, t_arr4, t_fire4 = y
    volley = p_ff_SNN * M_layer * J_ff_SNN
    rate_V1 = t < t_ref1 ? 0 : (E_L + bg_mean - V1) / tau_m
    rate_V2 = t < t_ref2 ? 0 : (E_L + bg_mean - V2) / tau_m
    rate_V3 = t < t_ref3 ? 0 : (E_L + bg_mean - V3) / tau_m
    rate_V4 = t < t_ref4 ? 0 : (E_L + bg_mean - V4) / tau_m
    if V3 > V_th
        y[9] = V_reset
        y[10] = t + tau_ref
        y[12] = t
        y[15] = t + delay_ff
    end
    (; p_ff_SNN, J_ff_SNN, M_layer, bg_mean, delay_ff, E_L, V_th, V_reset, tau_m, tau_ref) = p
    V1, t_ref1, t_arr1, t_fire1, V2, t_ref2, t_arr2, t_fire2, V3, t_ref3, t_arr3, t_fire3, V4, t_ref4, t_arr4, t_fire4 = y
    volley = p_ff_SNN * M_layer * J_ff_SNN
    rate_V1 = t < t_ref1 ? 0 : (E_L + bg_mean - V1) / tau_m
    rate_V2 = t < t_ref2 ? 0 : (E_L + bg_mean - V2) / tau_m
    rate_V3 = t < t_ref3 ? 0 : (E_L + bg_mean - V3) / tau_m
    rate_V4 = t < t_ref4 ? 0 : (E_L + bg_mean - V4) / tau_m
    if t >= t_arr4
        y[13] = V4 + volley
        y[15] = 1000000
    end
    (; p_ff_SNN, J_ff_SNN, M_layer, bg_mean, delay_ff, E_L, V_th, V_reset, tau_m, tau_ref) = p
    V1, t_ref1, t_arr1, t_fire1, V2, t_ref2, t_arr2, t_fire2, V3, t_ref3, t_arr3, t_fire3, V4, t_ref4, t_arr4, t_fire4 = y
    volley = p_ff_SNN * M_layer * J_ff_SNN
    rate_V1 = t < t_ref1 ? 0 : (E_L + bg_mean - V1) / tau_m
    rate_V2 = t < t_ref2 ? 0 : (E_L + bg_mean - V2) / tau_m
    rate_V3 = t < t_ref3 ? 0 : (E_L + bg_mean - V3) / tau_m
    rate_V4 = t < t_ref4 ? 0 : (E_L + bg_mean - V4) / tau_m
    if V4 > V_th
        y[13] = V_reset
        y[14] = t + tau_ref
        y[16] = t
    end
    return y
end

function simulate(; T = 120, dt = 0.1, p = PARAMETERS)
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
