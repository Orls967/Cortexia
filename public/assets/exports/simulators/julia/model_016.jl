# MODEL-016: Tsodyks-Markram Short-Term Synaptic Plasticity (STP)
# Equations and default parameters of the CORTEXIA browser model.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-TSODYKS-1997. For education and research, not for clinical use.
#
# Usage: include("model_016.jl"); t, Y = simulate()   # columns of Y: u, x, g_syn, t_next, n_left
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (U0_STP = 0.5, tau_rec_STP = 800.0, tau_facil_STP = 20.0, g_max = 5.0, tau_syn = 3.0, t_interval = 50.0,)
const INITIAL = Float64[0.5, 1, 0, 50, 10]

function derivatives(t, y, p)
    (; U0_STP, tau_rec_STP, tau_facil_STP, g_max, tau_syn, t_interval) = p
    u, x, g_syn, t_next, n_left = y

    return Float64[
        (U0_STP - u) / tau_facil_STP,  # du/dt
        (1 - x) / tau_rec_STP,  # dx/dt
        -g_syn / tau_syn,  # dg_syn/dt
        0,  # dt_next/dt
        0,  # dn_left/dt
    ]
end

function events!(t, y, p)
    (; U0_STP, tau_rec_STP, tau_facil_STP, g_max, tau_syn, t_interval) = p
    u, x, g_syn, t_next, n_left = y

    if t >= t_next && n_left > 0
        y[3] = g_syn + g_max * (u + U0_STP * (1 - u)) * x
        y[2] = x - (u + U0_STP * (1 - u)) * x
        y[1] = u + U0_STP * (1 - u)
        y[4] = t_next + t_interval
        y[5] = n_left - 1
    end
    return y
end

function simulate(; T = 800, dt = 0.1, p = PARAMETERS)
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
