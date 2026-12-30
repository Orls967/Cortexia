# MODEL-014: Voltage-Dependent NMDA Mg2+-Block Coincidence Synapse
# Equations and default parameters of the CORTEXIA browser model. Current clamp: the magnesium block changes with the postsynaptic voltage.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-TRAYNELIS-2010, REF-DESTEXHE-1994. For education and research, not for clinical use.
#
# Usage: include("model_014.jl"); t, Y = simulate()   # columns of Y: A_NMDA, B_NMDA, V, t_next, n_left
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (tau_d_NMDA = 100.0, Mg_out_NMDA = 1.0, tau_r_NMDA = 2.0, g_NMDA = 1.0, E_NMDA = 0.0, C_post = 200.0, gL_post = 10.0, EL_post = -70.0, t_interval = 20.0,)
const INITIAL = Float64[0, 0, -70, 10, 1]

function derivatives(t, y, p)
    (; tau_d_NMDA, Mg_out_NMDA, tau_r_NMDA, g_NMDA, E_NMDA, C_post, gL_post, EL_post, t_interval) = p
    A_NMDA, B_NMDA, V, t_next, n_left = y
    q_N = tau_r_NMDA / tau_d_NMDA
    norm_N = 1 / (q_N^(tau_r_NMDA / (tau_d_NMDA - tau_r_NMDA)) - q_N^(tau_d_NMDA / (tau_d_NMDA - tau_r_NMDA)))
    unblock = 1 / (1 + Mg_out_NMDA / 3.57 * exp(-0.062 * V))
    g_open = g_NMDA * norm_N * (B_NMDA - A_NMDA) * unblock
    return Float64[
        -A_NMDA / tau_r_NMDA,  # dA_NMDA/dt
        -B_NMDA / tau_d_NMDA,  # dB_NMDA/dt
        (-gL_post * (V - EL_post) - g_open * (V - E_NMDA)) / C_post,  # dV/dt
        0,  # dt_next/dt
        0,  # dn_left/dt
    ]
end

function events!(t, y, p)
    (; tau_d_NMDA, Mg_out_NMDA, tau_r_NMDA, g_NMDA, E_NMDA, C_post, gL_post, EL_post, t_interval) = p
    A_NMDA, B_NMDA, V, t_next, n_left = y
    q_N = tau_r_NMDA / tau_d_NMDA
    norm_N = 1 / (q_N^(tau_r_NMDA / (tau_d_NMDA - tau_r_NMDA)) - q_N^(tau_d_NMDA / (tau_d_NMDA - tau_r_NMDA)))
    unblock = 1 / (1 + Mg_out_NMDA / 3.57 * exp(-0.062 * V))
    g_open = g_NMDA * norm_N * (B_NMDA - A_NMDA) * unblock
    if t >= t_next && n_left > 0
        y[1] = A_NMDA + 1
        y[2] = B_NMDA + 1
        y[4] = t_next + t_interval
        y[5] = n_left - 1
    end
    return y
end

function simulate(; T = 400, dt = 0.1, p = PARAMETERS)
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
