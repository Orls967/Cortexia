# MODEL-028: Connectome Graph Diffusion & Structural-to-Functional Model
# Equations and default parameters of the CORTEXIA browser model. Ring lattice of 10 regions (4 neighbours each) without noise: decay of a pulse given to region 1.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-SANZ-LEON-2013, REF-RUBINOV-2010, REF-BREAKSPEAR-2017. For education and research, not for clinical use.
#
# Usage: include("model_028.jl"); t, Y = simulate()   # columns of Y: x1, x2, x3, x4, x5, x6, x7, x8, x9, x10
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (G_Connectome = 0.65, tau_x = 20.0,)
const INITIAL = Float64[1, 0, 0, 0, 0, 0, 0, 0, 0, 0]

function derivatives(t, y, p)
    (; G_Connectome, tau_x) = p
    x1, x2, x3, x4, x5, x6, x7, x8, x9, x10 = y

    return Float64[
        (-x1 + G_Connectome * 0.25 * (x2 + x3 + x9 + x10)) / tau_x,  # dx1/dt
        (-x2 + G_Connectome * 0.25 * (x3 + x4 + x10 + x1)) / tau_x,  # dx2/dt
        (-x3 + G_Connectome * 0.25 * (x4 + x5 + x1 + x2)) / tau_x,  # dx3/dt
        (-x4 + G_Connectome * 0.25 * (x5 + x6 + x2 + x3)) / tau_x,  # dx4/dt
        (-x5 + G_Connectome * 0.25 * (x6 + x7 + x3 + x4)) / tau_x,  # dx5/dt
        (-x6 + G_Connectome * 0.25 * (x7 + x8 + x4 + x5)) / tau_x,  # dx6/dt
        (-x7 + G_Connectome * 0.25 * (x8 + x9 + x5 + x6)) / tau_x,  # dx7/dt
        (-x8 + G_Connectome * 0.25 * (x9 + x10 + x6 + x7)) / tau_x,  # dx8/dt
        (-x9 + G_Connectome * 0.25 * (x10 + x1 + x7 + x8)) / tau_x,  # dx9/dt
        (-x10 + G_Connectome * 0.25 * (x1 + x2 + x8 + x9)) / tau_x,  # dx10/dt
    ]
end

function events!(t, y, p)
    # This model has no discontinuous events.
    return y
end

function simulate(; T = 300, dt = 0.5, p = PARAMETERS)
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
