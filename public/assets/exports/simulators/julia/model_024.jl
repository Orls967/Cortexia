# MODEL-024: Pair-Based & Triplet Spike-Timing-Dependent Plasticity (STDP)
# Equations and default parameters of the CORTEXIA browser model.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-BI-POO-1998, REF-GERSTNER-2014. For education and research, not for clinical use.
#
# Usage: include("model_024.jl"); t, Y = simulate()   # columns of Y: w, x_pre, y_post, t_pre, n_pre, t_post, n_post
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (tau_plus_STDP = 16.8, tau_minus_STDP = 33.7, A_plus_STDP = 0.01, A_minus_STDP = 0.0105, w_min = 0.0, w_max = 1.0, t_interval = 200.0,)
const INITIAL = Float64[0.5, 0, 0, 150, 60, 160, 60]

function derivatives(t, y, p)
    (; tau_plus_STDP, tau_minus_STDP, A_plus_STDP, A_minus_STDP, w_min, w_max, t_interval) = p
    w, x_pre, y_post, t_pre, n_pre, t_post, n_post = y
    w_dep = w - A_minus_STDP * y_post < w_min ? w_min : w - A_minus_STDP * y_post
    w_pot = w + A_plus_STDP * x_pre > w_max ? w_max : w + A_plus_STDP * x_pre
    return Float64[
        0,  # dw/dt
        -x_pre / tau_plus_STDP,  # dx_pre/dt
        -y_post / tau_minus_STDP,  # dy_post/dt
        0,  # dt_pre/dt
        0,  # dn_pre/dt
        0,  # dt_post/dt
        0,  # dn_post/dt
    ]
end

function events!(t, y, p)
    (; tau_plus_STDP, tau_minus_STDP, A_plus_STDP, A_minus_STDP, w_min, w_max, t_interval) = p
    w, x_pre, y_post, t_pre, n_pre, t_post, n_post = y
    w_dep = w - A_minus_STDP * y_post < w_min ? w_min : w - A_minus_STDP * y_post
    w_pot = w + A_plus_STDP * x_pre > w_max ? w_max : w + A_plus_STDP * x_pre
    if t >= t_pre && n_pre > 0
        y[1] = w_dep
        y[2] = x_pre + 1
        y[4] = t_pre + t_interval
        y[5] = n_pre - 1
    end
    (; tau_plus_STDP, tau_minus_STDP, A_plus_STDP, A_minus_STDP, w_min, w_max, t_interval) = p
    w, x_pre, y_post, t_pre, n_pre, t_post, n_post = y
    w_dep = w - A_minus_STDP * y_post < w_min ? w_min : w - A_minus_STDP * y_post
    w_pot = w + A_plus_STDP * x_pre > w_max ? w_max : w + A_plus_STDP * x_pre
    if t >= t_post && n_post > 0
        y[1] = w_pot
        y[3] = y_post + 1
        y[6] = t_post + t_interval
        y[7] = n_post - 1
    end
    return y
end

function simulate(; T = 12500, dt = 0.1, p = PARAMETERS)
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
