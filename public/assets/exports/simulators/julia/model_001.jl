# CORTEXIA v1.0.0 — Julia DifferentialEquations.jl Export
# Model: MODEL-001 — Hodgkin-Huxley Conductance-Based Membrane Model (L3)
# Disclaimer: Educational biophysical model; non-clinical.

using DifferentialEquations

function model_001!(du, u, p, t)
    V, m, h, n = u
    C_m, g_Na, g_K, g_L, E_Na, E_K, E_L, I_amp = p
    I_ext = (15.0 <= t <= 95.0) ? I_amp : 0.0
    am = 0.1 * (V + 40.0) / (1.0 - exp(-(V + 40.0) / 10.0) + 1e-9)
    bm = 4.0 * exp(-(V + 65.0) / 18.0)
    ah = 0.07 * exp(-(V + 65.0) / 20.0)
    bh = 1.0 / (1.0 + exp(-(V + 35.0) / 10.0))
    an = 0.01 * (V + 55.0) / (1.0 - exp(-(V + 55.0) / 10.0) + 1e-9)
    bn = 0.125 * exp(-(V + 65.0) / 80.0)
    du[1] = (I_ext - g_Na * m^3 * h * (V - E_Na) - g_K * n^4 * (V - E_K) - g_L * (V - E_L)) / C_m
    du[2] = am * (1.0 - m) - bm * m
    du[3] = ah * (1.0 - h) - bh * h
    du[4] = an * (1.0 - n) - bn * n
end

u0 = [-65.0, 0.05293, 0.59612, 0.31768]
p = (1.0, 120.0, 36.0, 0.3, 50.0, -77.0, -54.387, 10.0)
prob = ODEProblem(model_001!, u0, (0.0, 120.0), p)
sol = solve(prob, Tsit5(); dt=0.01, reltol=1e-6, abstol=1e-8)
