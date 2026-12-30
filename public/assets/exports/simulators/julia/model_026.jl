# MODEL-026: Dopamine Reward-Prediction-Error (TD-RL) Three-Factor Model
# Equations and default parameters of the CORTEXIA browser model. Two within-trial states (cue, delay) before the reward, one trial every 1000 ms. Traces are cleared at the cue.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-SCHULTZ-1997, REF-SUTTON-BARTO-2018. For education and research, not for clinical use.
#
# Usage: include("model_026.jl"); t, Y = simulate()   # columns of Y: w0, w1, e0, t_a, t_b
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (alpha_TDRL = 0.15, gamma_TDRL = 0.95, tau_e_TDRL = 1000.0, bin_ms = 100.0, reward = 1.0, trial_ms = 1000.0,)
const INITIAL = Float64[0, 0, 0, 500, 600]

function derivatives(t, y, p)
    (; alpha_TDRL, gamma_TDRL, tau_e_TDRL, bin_ms, reward, trial_ms) = p
    w0, w1, e0, t_a, t_b = y
    delta_1 = gamma_TDRL * w1 - w0
    delta_2 = reward - w1
    return Float64[
        0,  # dw0/dt
        0,  # dw1/dt
        -e0 / tau_e_TDRL,  # de0/dt
        0,  # dt_a/dt
        0,  # dt_b/dt
    ]
end

function events!(t, y, p)
    (; alpha_TDRL, gamma_TDRL, tau_e_TDRL, bin_ms, reward, trial_ms) = p
    w0, w1, e0, t_a, t_b = y
    delta_1 = gamma_TDRL * w1 - w0
    delta_2 = reward - w1
    if t >= t_a
        y[1] = w0 + alpha_TDRL * delta_1
        y[3] = 1
        y[4] = t_a + trial_ms
    end
    (; alpha_TDRL, gamma_TDRL, tau_e_TDRL, bin_ms, reward, trial_ms) = p
    w0, w1, e0, t_a, t_b = y
    delta_1 = gamma_TDRL * w1 - w0
    delta_2 = reward - w1
    if t >= t_b
        y[1] = w0 + alpha_TDRL * delta_2 * e0
        y[2] = w1 + alpha_TDRL * delta_2
        y[5] = t_b + trial_ms
    end
    return y
end

function simulate(; T = 100000, dt = 1, p = PARAMETERS)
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
