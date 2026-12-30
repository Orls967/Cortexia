# CORTEXIA v1.0.0 — Julia DifferentialEquations.jl Export
# Model: MODEL-021 — Brunel Sparse Balanced Recurrent E/I Spiking Network (L5)

using DifferentialEquations

sig(x) = 1.0 / (1.0 + exp(-1.3 * (x - 4.0)))

function model_021!(du, u, p, t)
    E, I = u
    wEE, wEI, wIE, wII, P_ext, Q_ext, tauE, tauI = p
    du[1] = (-E + (1.0 - E) * sig(wEE * E - wEI * I + P_ext)) / tauE
    du[2] = (-I + (1.0 - I) * sig(wIE * E - wII * I + Q_ext)) / tauI
end

prob = ODEProblem(model_021!, [0.12, 0.08], (0.0, 500.0), (16.0, 12.0, 15.0, 3.0, 2.6, 0.2, 10.0, 14.0))
sol = solve(prob, Tsit5(); dt=0.1)
