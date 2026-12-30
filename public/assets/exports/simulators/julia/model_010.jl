# MODEL-010: Passive Cable & Multi-Compartment Rall Dendritic Model
# Equations and default parameters of the CORTEXIA browser model. Unbranched cable with 10 compartments; current enters at V1.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-RALL-1962, REF-DAYAN-2001. For education and research, not for clinical use.
#
# Usage: include("model_010.jl"); t, Y = simulate()   # columns of Y: V1, V2, V3, V4, V5, V6, V7, V8, V9, V10
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (lambda_cable = 250.0, length_um = 500.0, tau_m = 20.0, R_inf = 100.0, E_L = -70.0, I_amp = 100.0, t_on = 5.0,)
const INITIAL = Float64[-70, -70, -70, -70, -70, -70, -70, -70, -70, -70]

function derivatives(t, y, p)
    (; lambda_cable, length_um, tau_m, R_inf, E_L, I_amp, t_on) = p
    V1, V2, V3, V4, V5, V6, V7, V8, V9, V10 = y
    I_ext = t >= t_on ? I_amp : 0
    G_inf = 1000 / R_inf
    x_step = length_um / 9
    g_leak = G_inf * x_step / lambda_cable
    g_axial = G_inf * lambda_cable / x_step
    return Float64[
        (-(0.5 * g_leak) * (V1 - E_L) + g_axial * (V2 - V1) + I_ext) / (tau_m * (0.5 * g_leak)),  # dV1/dt
        (-g_leak * (V2 - E_L) + g_axial * (V1 - V2) + g_axial * (V3 - V2)) / (tau_m * g_leak),  # dV2/dt
        (-g_leak * (V3 - E_L) + g_axial * (V2 - V3) + g_axial * (V4 - V3)) / (tau_m * g_leak),  # dV3/dt
        (-g_leak * (V4 - E_L) + g_axial * (V3 - V4) + g_axial * (V5 - V4)) / (tau_m * g_leak),  # dV4/dt
        (-g_leak * (V5 - E_L) + g_axial * (V4 - V5) + g_axial * (V6 - V5)) / (tau_m * g_leak),  # dV5/dt
        (-g_leak * (V6 - E_L) + g_axial * (V5 - V6) + g_axial * (V7 - V6)) / (tau_m * g_leak),  # dV6/dt
        (-g_leak * (V7 - E_L) + g_axial * (V6 - V7) + g_axial * (V8 - V7)) / (tau_m * g_leak),  # dV7/dt
        (-g_leak * (V8 - E_L) + g_axial * (V7 - V8) + g_axial * (V9 - V8)) / (tau_m * g_leak),  # dV8/dt
        (-g_leak * (V9 - E_L) + g_axial * (V8 - V9) + g_axial * (V10 - V9)) / (tau_m * g_leak),  # dV9/dt
        (-(0.5 * g_leak) * (V10 - E_L) + g_axial * (V9 - V10)) / (tau_m * (0.5 * g_leak)),  # dV10/dt
    ]
end

function events!(t, y, p)
    # This model has no discontinuous events.
    return y
end

function simulate(; T = 200, dt = 0.02, p = PARAMETERS)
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
