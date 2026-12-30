# MODEL-013: Bi-Exponential AMPA & GABA_A Conductance Synapse
# Equations and default parameters of the CORTEXIA browser model. Current clamp: the postsynaptic membrane is free to move.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-DESTEXHE-1994, REF-SIGEL-2012. For education and research, not for clinical use.
#
# Usage: include("model_013.jl"); t, Y = simulate()   # columns of Y: r_A, d_A, r_G, d_G, V, t_next, n_left
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (tau_r_AMPA = 0.4, tau_d_AMPA = 2.0, g_AMPA = 1.0, E_AMPA = 0.0, tau_r_GABAA = 0.5, tau_d_GABAA = 8.0, g_GABA = 1.0, E_GABAA = -75.0, C_post = 200.0, gL_post = 10.0, EL_post = -70.0, t_interval = 20.0,)
const INITIAL = Float64[0, 0, 0, 0, -70, 10, 1]

function derivatives(t, y, p)
    (; tau_r_AMPA, tau_d_AMPA, g_AMPA, E_AMPA, tau_r_GABAA, tau_d_GABAA, g_GABA, E_GABAA, C_post, gL_post, EL_post, t_interval) = p
    r_A, d_A, r_G, d_G, V, t_next, n_left = y
    q_A = tau_r_AMPA / tau_d_AMPA
    norm_A = 1 / (q_A^(tau_r_AMPA / (tau_d_AMPA - tau_r_AMPA)) - q_A^(tau_d_AMPA / (tau_d_AMPA - tau_r_AMPA)))
    q_G = tau_r_GABAA / tau_d_GABAA
    norm_G = 1 / (q_G^(tau_r_GABAA / (tau_d_GABAA - tau_r_GABAA)) - q_G^(tau_d_GABAA / (tau_d_GABAA - tau_r_GABAA)))
    gA = g_AMPA * norm_A * (d_A - r_A)
    gG = g_GABA * norm_G * (d_G - r_G)
    return Float64[
        -r_A / tau_r_AMPA,  # dr_A/dt
        -d_A / tau_d_AMPA,  # dd_A/dt
        -r_G / tau_r_GABAA,  # dr_G/dt
        -d_G / tau_d_GABAA,  # dd_G/dt
        (-gL_post * (V - EL_post) - gA * (V - E_AMPA) - gG * (V - E_GABAA)) / C_post,  # dV/dt
        0,  # dt_next/dt
        0,  # dn_left/dt
    ]
end

function events!(t, y, p)
    (; tau_r_AMPA, tau_d_AMPA, g_AMPA, E_AMPA, tau_r_GABAA, tau_d_GABAA, g_GABA, E_GABAA, C_post, gL_post, EL_post, t_interval) = p
    r_A, d_A, r_G, d_G, V, t_next, n_left = y
    q_A = tau_r_AMPA / tau_d_AMPA
    norm_A = 1 / (q_A^(tau_r_AMPA / (tau_d_AMPA - tau_r_AMPA)) - q_A^(tau_d_AMPA / (tau_d_AMPA - tau_r_AMPA)))
    q_G = tau_r_GABAA / tau_d_GABAA
    norm_G = 1 / (q_G^(tau_r_GABAA / (tau_d_GABAA - tau_r_GABAA)) - q_G^(tau_d_GABAA / (tau_d_GABAA - tau_r_GABAA)))
    gA = g_AMPA * norm_A * (d_A - r_A)
    gG = g_GABA * norm_G * (d_G - r_G)
    if t >= t_next && n_left > 0
        y[1] = r_A + 1
        y[2] = d_A + 1
        y[3] = r_G + 1
        y[4] = d_G + 1
        y[6] = t_next + t_interval
        y[7] = n_left - 1
    end
    return y
end

function simulate(; T = 50, dt = 0.05, p = PARAMETERS)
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
