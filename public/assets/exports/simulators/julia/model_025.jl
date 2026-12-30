# MODEL-025: Multiplicative Homeostatic Synaptic Scaling Model
# Equations and default parameters of the CORTEXIA browser model.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-TURRIGIANO-2008. For education and research, not for clinical use.
#
# Usage: include("model_025.jl"); t, Y = simulate()   # columns of Y: r_bar, w1, w2, w3, w4, w5, w6, w7, w8
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (r_target_Homeo = 5.0, tau_H_Homeo = 5000.0, tau_r = 1000.0, gamma_H = 0.25, x_in = 1.25, input_scale = 0.5, t_perturb = 5000.0,)
const INITIAL = Float64[5, 0.2, 0.285714286, 0.371428571, 0.457142857, 0.542857143, 0.628571429, 0.714285714, 0.8]

function derivatives(t, y, p)
    (; r_target_Homeo, tau_H_Homeo, tau_r, gamma_H, x_in, input_scale, t_perturb) = p
    r_bar, w1, w2, w3, w4, w5, w6, w7, w8 = y
    gain = t >= t_perturb ? input_scale : 1
    rate = x_in * gain * (w1 + w2 + w3 + w4 + w5 + w6 + w7 + w8)
    err = gamma_H * (r_target_Homeo - r_bar) / tau_H_Homeo
    return Float64[
        (rate - r_bar) / tau_r,  # dr_bar/dt
        err * w1,  # dw1/dt
        err * w2,  # dw2/dt
        err * w3,  # dw3/dt
        err * w4,  # dw4/dt
        err * w5,  # dw5/dt
        err * w6,  # dw6/dt
        err * w7,  # dw7/dt
        err * w8,  # dw8/dt
    ]
end

function events!(t, y, p)
    # This model has no discontinuous events.
    return y
end

function simulate(; T = 60000, dt = 10, p = PARAMETERS)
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
