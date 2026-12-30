# MODEL-012: Alpha-Function Postsynaptic Conductance Model
# Equations and default parameters of the CORTEXIA browser model. Current clamp: the postsynaptic membrane is free to depolarize.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-DAYAN-2001, REF-DESTEXHE-1994. For education and research, not for clinical use.
#
# Usage: include("model_012.jl"); t, Y = simulate()   # columns of Y: z, g_syn, V, t_next, n_left
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (g_max_alpha = 2.0, tau_alpha = 2.0, E_rev = 0.0, C_post = 200.0, gL_post = 10.0, EL_post = -70.0, t_interval = 20.0,)
const INITIAL = Float64[0, 0, -70, 10, 1]

function derivatives(t, y, p)
    (; g_max_alpha, tau_alpha, E_rev, C_post, gL_post, EL_post, t_interval) = p
    z, g_syn, V, t_next, n_left = y

    return Float64[
        -z / tau_alpha,  # dz/dt
        (g_max_alpha * z - g_syn) / tau_alpha,  # dg_syn/dt
        (-gL_post * (V - EL_post) - g_syn * (V - E_rev)) / C_post,  # dV/dt
        0,  # dt_next/dt
        0,  # dn_left/dt
    ]
end

function events!(t, y, p)
    (; g_max_alpha, tau_alpha, E_rev, C_post, gL_post, EL_post, t_interval) = p
    z, g_syn, V, t_next, n_left = y

    if t >= t_next && n_left > 0
        y[1] = z + exp(1)
        y[4] = t_next + t_interval
        y[5] = n_left - 1
    end
    return y
end

function simulate(; T = 50, dt = 0.1, p = PARAMETERS)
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
