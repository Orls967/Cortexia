# MODEL-023: Rate-Based Hebbian, Oja PCA & BCM Plasticity Model
# Equations and default parameters of the CORTEXIA browser model. Oja's rule averaged over the input distribution: the random inputs enter through their covariance matrix.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-OJA-1982, REF-BCM-1982, REF-DAYAN-2001. For education and research, not for clinical use.
#
# Usage: include("model_023.jl"); t, Y = simulate()   # columns of Y: w1, w2
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (alpha_Oja = 1.0, tau_w = 500.0, rho_in = 0.8, sigma_1 = 1.0, sigma_2 = 0.7,)
const INITIAL = Float64[0.5, 0.2]

function derivatives(t, y, p)
    (; alpha_Oja, tau_w, rho_in, sigma_1, sigma_2) = p
    w1, w2 = y
    C12 = rho_in * sigma_1 * sigma_2
    Cw1 = sigma_1^2 * w1 + C12 * w2
    Cw2 = C12 * w1 + sigma_2^2 * w2
    y2_mean = w1 * Cw1 + w2 * Cw2
    return Float64[
        (Cw1 - alpha_Oja * y2_mean * w1) / tau_w,  # dw1/dt
        (Cw2 - alpha_Oja * y2_mean * w2) / tau_w,  # dw2/dt
    ]
end

function events!(t, y, p)
    # This model has no discontinuous events.
    return y
end

function simulate(; T = 20000, dt = 1, p = PARAMETERS)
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
