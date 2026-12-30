# CORTEXIA v1.0.0 — Julia DifferentialEquations.jl Export
# Model: MODEL-027 — Kuramoto Coupled Phase Oscillator Network (68-Region DK Connectome Oscillators)

using DifferentialEquations, Random

function model_027!(du, theta, p, t)
    omega, K = p
    z = sum(exp.(im .* theta)) / length(theta)
    R, psi = abs(z), angle(z)
    @. du = omega + K * R * sin(psi - theta)
end

rng = MersenneTwister(42)
N = 68
u0 = 2pi .* rand(rng, N)
omega = 2pi .* (10.0 .+ 0.8 .* randn(rng, N))
prob = ODEProblem(model_027!, u0, (0.0, 3.0), (omega, 2.4))
sol = solve(prob, Tsit5(); dt=0.002)
