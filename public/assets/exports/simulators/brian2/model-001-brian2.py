"""CORTEXIA v1.0.0 — Brian2 Simulator Export
Model: MODEL-001 — Hodgkin-Huxley Conductance-Based Membrane Model
Family: FAM-01 (Biophysical Conductance Membrane) | Scale: L3
References: REF-HH-1952, REF-DAYAN-2001
Disclaimer: Educational computational neuroscience script; non-clinical.
"""

from brian2 import (
    NeuronGroup,
    StateMonitor,
    SpikeMonitor,
    defaultclock,
    run,
    ms,
    mV,
    uF,
    mS,
    cm,
    uA,
    nS,
    pA,
    Hz,
)

defaultclock.dt = 0.01 * ms

C_m = 1.0 * uF / cm**2
g_Na = 120.0 * mS / cm**2
g_K = 36.0 * mS / cm**2
g_L = 0.3 * mS / cm**2
E_Na = 50.0 * mV
E_K = -77.0 * mV
E_L = -54.387 * mV
I_ext = 10.0 * uA / cm**2

eqs = """
dV/dt = (I_ext - g_Na * m**3 * h * (V - E_Na) - g_K * n**4 * (V - E_K) - g_L * (V - E_L)) / C_m : volt
dm/dt = alpha_m * (1 - m) - beta_m * m : 1
dh/dt = alpha_h * (1 - h) - beta_h * h : 1
dn/dt = alpha_n * (1 - n) - beta_n * n : 1
alpha_m = 0.1 / ms * (V / mV + 40) / (1 - exp(-(V / mV + 40) / 10) + 1e-9) : Hz
beta_m  = 4.0 / ms * exp(-(V / mV + 65) / 18) : Hz
alpha_h = 0.07 / ms * exp(-(V / mV + 65) / 20) : Hz
beta_h  = 1.0 / ms / (1 + exp(-(V / mV + 35) / 10)) : Hz
alpha_n = 0.01 / ms * (V / mV + 55) / (1 - exp(-(V / mV + 55) / 10) + 1e-9) : Hz
beta_n  = 0.125 / ms * exp(-(V / mV + 65) / 80) : Hz
"""


def run_simulation(duration_ms: float = 100.0):
    G = NeuronGroup(1, eqs, method="rk4", threshold="V > 0 * mV", refractory=2 * ms)
    G.V = -65.0 * mV
    G.m = 0.05293
    G.h = 0.59612
    G.n = 0.31768
    mon = StateMonitor(G, ["V", "m", "h", "n"], record=True)
    sp = SpikeMonitor(G)
    run(duration_ms * ms)
    return mon, sp


if __name__ == "__main__":
    mon, sp = run_simulation()
    print(f"MODEL-001: {sp.num_spikes} spikes, peak V={float(mon.V[0].max()/mV):.2f} mV")
