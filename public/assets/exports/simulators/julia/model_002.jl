# MODEL-002: Morris-Lecar Ca2+/K+ Conductance Model
# Equations and default parameters of the CORTEXIA browser model.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-MORRIS-LECAR-1981, REF-GERSTNER-2014. For education and research, not for clinical use.
#
# Usage: include("model_002.jl"); t, Y = simulate()   # columns of Y: V, W
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (C_m_ML = 20.0, g_Ca_ML = 4.4, g_K_ML = 8.0, g_L_ML = 2.0, E_Ca = 120.0, E_K_ML = -84.0, E_L_ML = -60.0, V_1 = -1.2, V_2 = 18.0, V_3 = 2.0, V_4 = 30.0, phi_ML = 0.04, I_amp = 100.0, t_on = 20.0,)
const INITIAL = Float64[-60, 0.0149]

function derivatives(t, y, p)
    (; C_m_ML, g_Ca_ML, g_K_ML, g_L_ML, E_Ca, E_K_ML, E_L_ML, V_1, V_2, V_3, V_4, phi_ML, I_amp, t_on) = p
    V, W = y
    I_ext = t >= t_on ? I_amp : 0
    m_ss = 0.5 * (1 + tanh((V - V_1) / V_2))
    w_ss = 0.5 * (1 + tanh((V - V_3) / V_4))
    w_speed = cosh((V - V_3) / (2 * V_4))
    return Float64[
        (I_ext - g_Ca_ML * m_ss * (V - E_Ca) - g_K_ML * W * (V - E_K_ML) - g_L_ML * (V - E_L_ML)) / C_m_ML,  # dV/dt
        phi_ML * (w_ss - W) * w_speed,  # dW/dt
    ]
end

function events!(t, y, p)
    # This model has no discontinuous events.
    return y
end

function simulate(; T = 600, dt = 0.05, p = PARAMETERS)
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
