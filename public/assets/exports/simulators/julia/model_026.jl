# CORTEXIA v1.0.0 — Julia DifferentialEquations.jl Export
# Model: MODEL-026 — Dopamine Reward-Prediction-Error (TD-RL) Three-Factor Model (L9)

using DifferentialEquations

function model_026!(du, u, p, t)
    v, w = u
    a, b, tau, I_amp = p
    I_ext = (20.0 <= t <= 180.0) ? I_amp : 0.0
    du[1] = v - (v^3) / 3.0 - w + I_ext
    du[2] = (v + a - b * w) / tau
end

prob = ODEProblem(model_026!, [-1.2, -0.62], (0.0, 200.0), (0.7, 0.8, 12.5, 0.55))
sol = solve(prob, Tsit5(); dt=1.0)
