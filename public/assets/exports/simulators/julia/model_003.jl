# MODEL-003: Connor-Stevens Transient A-Current Conductance Model
# Equations and default parameters of the CORTEXIA browser model.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-DAYAN-2001. For education and research, not for clinical use.
#
# Usage: include("model_003.jl"); t, Y = simulate()   # columns of Y: V, m, h, n, a, b
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (g_A_max = 47.7, E_A = -75.0, g_Na_CS = 120.0, g_K_CS = 20.0, g_L_CS = 0.3, C_m_CS = 1.0, E_Na_CS = 55.0, E_K_CS = -72.0, E_L_CS = -17.0, I_amp = 12.0, t_on = 20.0,)
const INITIAL = Float64[-68, 0.010041258, 0.96602141, 0.15562712, 0.54031151, 0.28913062]

function derivatives(t, y, p)
    (; g_A_max, E_A, g_Na_CS, g_K_CS, g_L_CS, C_m_CS, E_Na_CS, E_K_CS, E_L_CS, I_amp, t_on) = p
    V, m, h, n, a, b = y
    I_ext = t >= t_on ? I_amp : 0
    x_lm = 0.1 * (V + 29.7)
    lm = abs(x_lm) < 0.000001 ? 1 + x_lm / 2 : x_lm / (1 - exp(-x_lm))
    am = 3.8 * lm
    bm = 15.2 * exp(-0.0556 * (V + 54.7))
    ah = 0.266 * exp(-0.05 * (V + 48))
    bh = 3.8 / (1 + exp(-0.1 * (V + 18)))
    x_ln = 0.1 * (V + 45.7)
    ln = abs(x_ln) < 0.000001 ? 1 + x_ln / 2 : x_ln / (1 - exp(-x_ln))
    an = 0.2 * ln
    bn = 0.25 * exp(-0.0125 * (V + 55.7))
    a_ss = (0.0761 * exp(0.0314 * (V + 94.22)) / (1 + exp(0.0346 * (V + 1.17))))^(1 / 3)
    tau_a = 0.3632 + 1.158 / (1 + exp(0.0497 * (V + 55.96)))
    b_ss = (1 / (1 + exp(0.0688 * (V + 53.3))))^4
    tau_b = 1.24 + 2.678 / (1 + exp(0.0624 * (V + 50)))
    return Float64[
        (I_ext - g_Na_CS * m^3 * h * (V - E_Na_CS) - g_K_CS * n^4 * (V - E_K_CS) - g_A_max * a^3 * b * (V - E_A) - g_L_CS * (V - E_L_CS)) / C_m_CS,  # dV/dt
        am * (1 - m) - bm * m,  # dm/dt
        ah * (1 - h) - bh * h,  # dh/dt
        an * (1 - n) - bn * n,  # dn/dt
        (a_ss - a) / tau_a,  # da/dt
        (b_ss - b) / tau_b,  # db/dt
    ]
end

function events!(t, y, p)
    # This model has no discontinuous events.
    return y
end

function simulate(; T = 300, dt = 0.01, p = PARAMETERS)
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
