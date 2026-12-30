# MODEL-019: Wong-Wang Two-Population Decision Attractor Model
# Equations and default parameters of the CORTEXIA browser model. Without the synaptic noise of the app, so the stronger input always wins.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-GERSTNER-2014. For education and research, not for clinical use.
#
# Usage: include("model_019.jl"); t, Y = simulate()   # columns of Y: S1, S2
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (J_self_WW = 0.2609, J_cross_WW = 0.0497, coherence = 6.4, mu0 = 30.0, stim_on = 500.0, stim_dur = 2000.0, I0 = 0.3255, tau_S = 100.0, gamma_WW = 0.641,)
const INITIAL = Float64[0.1, 0.1]

function derivatives(t, y, p)
    (; J_self_WW, J_cross_WW, coherence, mu0, stim_on, stim_dur, I0, tau_S, gamma_WW) = p
    S1, S2 = y
    gate = t >= stim_on && t < stim_on + stim_dur ? 1 : 0
    x_in1 = J_self_WW * S1 - J_cross_WW * S2 + I0 + gate * 0.00052 * mu0 * (1 + coherence / 100)
    x_in2 = J_self_WW * S2 - J_cross_WW * S1 + I0 + gate * 0.00052 * mu0 * (1 - coherence / 100)
    u1 = 270 * x_in1 - 108
    r1 = abs(u1) < 0.000001 ? 1 / 0.154 : u1 / (1 - exp(-0.154 * u1))
    u2 = 270 * x_in2 - 108
    r2 = abs(u2) < 0.000001 ? 1 / 0.154 : u2 / (1 - exp(-0.154 * u2))
    return Float64[
        -S1 / tau_S + (1 - S1) * gamma_WW * r1 * 0.001,  # dS1/dt
        -S2 / tau_S + (1 - S2) * gamma_WW * r2 * 0.001,  # dS2/dt
    ]
end

function events!(t, y, p)
    # This model has no discontinuous events.
    return y
end

function simulate(; T = 3500, dt = 0.5, p = PARAMETERS)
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
