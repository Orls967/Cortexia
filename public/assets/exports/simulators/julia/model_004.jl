# MODEL-004: FitzHugh-Nagumo Phase-Plane Excitable Model
# Equations and default parameters of the CORTEXIA browser model.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-FITZHUGH-1961, REF-NAGUMO-1962. For education and research, not for clinical use.
#
# Usage: include("model_004.jl"); t, Y = simulate()   # columns of Y: V, W
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (a_FHN = 0.7, b_FHN = 0.8, eps_FHN = 0.08, I_amp = 0.5, t_on = 0.0,)
const INITIAL = Float64[-1.2, -0.625]

function derivatives(t, y, p)
    (; a_FHN, b_FHN, eps_FHN, I_amp, t_on) = p
    V, W = y
    I_ext = t >= t_on ? I_amp : 0
    return Float64[
        V - V^3 / 3 - W + I_ext,  # dV/dt
        eps_FHN * (V + a_FHN - b_FHN * W),  # dW/dt
    ]
end

function events!(t, y, p)
    # This model has no discontinuous events.
    return y
end

function simulate(; T = 200, dt = 0.05, p = PARAMETERS)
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
