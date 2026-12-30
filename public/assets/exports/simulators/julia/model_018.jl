# MODEL-018: Jansen-Rit Cortical Column Neural Mass Model
# Equations and default parameters of the CORTEXIA browser model. The random pulse input is replaced by its mean, p_mean. EEG signal = y1 - y2.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-JANSEN-RIT-1995, REF-BUZSAKI-2012. For education and research, not for clinical use.
#
# Usage: include("model_018.jl"); t, Y = simulate()   # columns of Y: y0, y1, y2, y3, y4, y5
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (A_JR = 3.25, B_JR = 22.0, C_JR = 135.0, a_rate = 100.0, b_rate = 50.0, p_mean = 220.0, v0 = 6.0, e0 = 2.5, r_slope = 0.56,)
const INITIAL = Float64[0, 0, 0, 0, 0, 0]

function derivatives(t, y, p)
    (; A_JR, B_JR, C_JR, a_rate, b_rate, p_mean, v0, e0, r_slope) = p
    y0, y1, y2, y3, y4, y5 = y
    S_pyr = 2 * e0 / (1 + exp(r_slope * (v0 - (y1 - y2))))
    S_exc = 2 * e0 / (1 + exp(r_slope * (v0 - C_JR * y0)))
    S_inh = 2 * e0 / (1 + exp(r_slope * (v0 - 0.25 * C_JR * y0)))
    return Float64[
        0.001 * y3,  # dy0/dt
        0.001 * y4,  # dy1/dt
        0.001 * y5,  # dy2/dt
        0.001 * (A_JR * a_rate * S_pyr - 2 * a_rate * y3 - a_rate^2 * y0),  # dy3/dt
        0.001 * (A_JR * a_rate * (p_mean + 0.8 * C_JR * S_exc) - 2 * a_rate * y4 - a_rate^2 * y1),  # dy4/dt
        0.001 * (B_JR * b_rate * 0.25 * C_JR * S_inh - 2 * b_rate * y5 - b_rate^2 * y2),  # dy5/dt
    ]
end

function events!(t, y, p)
    # This model has no discontinuous events.
    return y
end

function simulate(; T = 3000, dt = 0.5, p = PARAMETERS)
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
