# MODEL-009: Izhikevich 2D Phenomenological Spiking Model
# Equations and default parameters of the CORTEXIA browser model.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-IZHIKEVICH-2003. For education and research, not for clinical use.
#
# Usage: include("model_009.jl"); t, Y = simulate()   # columns of Y: V, u, n_spikes
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (a_Izh = 0.02, b_Izh = 0.2, c_Izh = -65.0, d_Izh = 8.0, I_amp = 10.0, t_on = 20.0,)
const INITIAL = Float64[-65, -13, 0]

function derivatives(t, y, p)
    (; a_Izh, b_Izh, c_Izh, d_Izh, I_amp, t_on) = p
    V, u, n_spikes = y
    I_ext = t >= t_on ? I_amp : 0
    return Float64[
        0.04 * V^2 + 5 * V + 140 - u + I_ext,  # dV/dt
        a_Izh * (b_Izh * V - u),  # du/dt
        0,  # dn_spikes/dt
    ]
end

function events!(t, y, p)
    (; a_Izh, b_Izh, c_Izh, d_Izh, I_amp, t_on) = p
    V, u, n_spikes = y
    I_ext = t >= t_on ? I_amp : 0
    if V > 30
        y[1] = c_Izh
        y[2] = u + d_Izh
        y[3] = n_spikes + 1
    end
    return y
end

function simulate(; T = 1000, dt = 0.05, p = PARAMETERS)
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
