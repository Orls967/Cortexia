# MODEL-022: Vogels Inhibitory-Plasticity Balanced E/I Network
# Equations and default parameters of the CORTEXIA browser model. One excitatory neuron with a plastic inhibitory pathway that fires regularly at 100 Hz; it settles at the target rate rho0_Vogels. The full network is in the Brian2 export.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-VOGELS-2011. For education and research, not for clinical use.
#
# Usage: include("model_022.jl"); t, Y = simulate()   # columns of Y: V, gI, x_pre, x_post, w, t_ref_end, n_spikes, t_next, n_left
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (rho0_Vogels = 5.0, eta_Vogels = 0.005, tau_STDP = 20.0, g_I_total = 20.0, g_E_mean = 2.0, I_bg = 200.0, C_m = 200.0, g_L = 10.0, E_L = -60.0, V_th = -50.0, V_reset = -60.0, tau_ref = 5.0, E_I = -80.0, tau_I = 10.0, w_max = 3.0, t_interval = 10.0,)
const INITIAL = Float64[-60, 0, 0, 0, 0.02, 0, 0, 20, 1000000]

function derivatives(t, y, p)
    (; rho0_Vogels, eta_Vogels, tau_STDP, g_I_total, g_E_mean, I_bg, C_m, g_L, E_L, V_th, V_reset, tau_ref, E_I, tau_I, w_max, t_interval) = p
    V, gI, x_pre, x_post, w, t_ref_end, n_spikes, t_next, n_left = y
    alpha = 2 * rho0_Vogels * 0.001 * tau_STDP
    w_pre = w + eta_Vogels * (x_post - alpha) < 0 ? 0 : w + eta_Vogels * (x_post - alpha)
    w_post = w + eta_Vogels * x_pre > w_max ? w_max : w + eta_Vogels * x_pre
    rate_V = t < t_ref_end ? 0 : (-g_L * (V - E_L) - g_E_mean * V - gI * (V - E_I) + I_bg) / C_m
    return Float64[
        rate_V,  # dV/dt
        -gI / tau_I,  # dgI/dt
        -x_pre / tau_STDP,  # dx_pre/dt
        -x_post / tau_STDP,  # dx_post/dt
        0,  # dw/dt
        0,  # dt_ref_end/dt
        0,  # dn_spikes/dt
        0,  # dt_next/dt
        0,  # dn_left/dt
    ]
end

function events!(t, y, p)
    (; rho0_Vogels, eta_Vogels, tau_STDP, g_I_total, g_E_mean, I_bg, C_m, g_L, E_L, V_th, V_reset, tau_ref, E_I, tau_I, w_max, t_interval) = p
    V, gI, x_pre, x_post, w, t_ref_end, n_spikes, t_next, n_left = y
    alpha = 2 * rho0_Vogels * 0.001 * tau_STDP
    w_pre = w + eta_Vogels * (x_post - alpha) < 0 ? 0 : w + eta_Vogels * (x_post - alpha)
    w_post = w + eta_Vogels * x_pre > w_max ? w_max : w + eta_Vogels * x_pre
    rate_V = t < t_ref_end ? 0 : (-g_L * (V - E_L) - g_E_mean * V - gI * (V - E_I) + I_bg) / C_m
    if t >= t_next && n_left > 0
        y[2] = gI + g_I_total * w
        y[5] = w_pre
        y[3] = x_pre + 1
        y[8] = t_next + t_interval
        y[9] = n_left - 1
    end
    (; rho0_Vogels, eta_Vogels, tau_STDP, g_I_total, g_E_mean, I_bg, C_m, g_L, E_L, V_th, V_reset, tau_ref, E_I, tau_I, w_max, t_interval) = p
    V, gI, x_pre, x_post, w, t_ref_end, n_spikes, t_next, n_left = y
    alpha = 2 * rho0_Vogels * 0.001 * tau_STDP
    w_pre = w + eta_Vogels * (x_post - alpha) < 0 ? 0 : w + eta_Vogels * (x_post - alpha)
    w_post = w + eta_Vogels * x_pre > w_max ? w_max : w + eta_Vogels * x_pre
    rate_V = t < t_ref_end ? 0 : (-g_L * (V - E_L) - g_E_mean * V - gI * (V - E_I) + I_bg) / C_m
    if V > V_th
        y[1] = V_reset
        y[5] = w_post
        y[4] = x_post + 1
        y[6] = t + tau_ref
        y[7] = n_spikes + 1
    end
    return y
end

function simulate(; T = 60000, dt = 0.1, p = PARAMETERS)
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
