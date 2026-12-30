# MODEL-001: Hodgkin-Huxley Conductance-Based Membrane Model
# Equations and default parameters of the CORTEXIA browser model.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-HH-1952, REF-DAYAN-2001. For education and research, not for clinical use.
#
# Usage: include("model_001.jl"); t, Y = simulate()   # columns of Y: V, m, h, n
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (C_m = 1.0, g_Na_max = 120.0, g_K_max = 36.0, g_L = 0.3, E_Na = 50.0, E_K = -77.0, E_L = -54.387, T_celsius = 6.3, I_amp = 10.0, t_on = 5.0,)
const INITIAL = Float64[-65, 0.05293, 0.59612, 0.31768]

function derivatives(t, y, p)
    (; C_m, g_Na_max, g_K_max, g_L, E_Na, E_K, E_L, T_celsius, I_amp, t_on) = p
    V, m, h, n = y
    I_ext = t >= t_on ? I_amp : 0
    phi = 3^((T_celsius - 6.3) / 10)
    x_am = (V + 40) / 10
    am = abs(x_am) < 0.000001 ? 1 + x_am / 2 : x_am / (1 - exp(-x_am))
    bm = 4 * exp(-(V + 65) / 18)
    ah = 0.07 * exp(-(V + 65) / 20)
    bh = 1 / (1 + exp(-(V + 35) / 10))
    x_ln = (V + 55) / 10
    ln = abs(x_ln) < 0.000001 ? 1 + x_ln / 2 : x_ln / (1 - exp(-x_ln))
    an = 0.1 * ln
    bn = 0.125 * exp(-(V + 65) / 80)
    return Float64[
        (I_ext - g_Na_max * m^3 * h * (V - E_Na) - g_K_max * n^4 * (V - E_K) - g_L * (V - E_L)) / C_m,  # dV/dt
        phi * (am * (1 - m) - bm * m),  # dm/dt
        phi * (ah * (1 - h) - bh * h),  # dh/dt
        phi * (an * (1 - n) - bn * n),  # dn/dt
    ]
end

function events!(t, y, p)
    # This model has no discontinuous events.
    return y
end

function simulate(; T = 50, dt = 0.01, p = PARAMETERS)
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
