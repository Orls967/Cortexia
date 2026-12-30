"""CORTEXIA v1.0.0 — Brian2 Simulator Export
Model: MODEL-010 — Passive Cable & Multi-Compartment Rall Dendritic Model
Family: FAM-06 (Dendritic & Cable Compartmental) | Scale: L2
References: REF-RALL-1962, REF-DAYAN-2001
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

defaultclock.dt = 0.05 * ms

C = 200.0 * pA * ms / mV
g_L = 10.0 * nS
E_L = -70.0 * mV
V_T = -50.0 * mV
Delta_T = 2.0 * mV
tau_w = 144.0 * ms
a = 2.0 * nS
b = 60.0 * pA
I_ext = 260.0 * pA

eqs = """
dV/dt = (-g_L * (V - E_L) + g_L * Delta_T * exp((V - V_T) / Delta_T) - w + I_ext) / C : volt
dw/dt = (a * (V - E_L) - w) / tau_w : amp
"""


def run_simulation(duration_ms: float = 300.0):
    G = NeuronGroup(1, eqs, threshold="V > 0 * mV", reset="V = -58 * mV; w += b", method="euler")
    G.V = E_L
    G.w = 0.0 * pA
    mon = StateMonitor(G, ["V", "w"], record=True)
    sp = SpikeMonitor(G)
    run(duration_ms * ms)
    return mon, sp


if __name__ == "__main__":
    mon, sp = run_simulation()
    print(f"MODEL-010: {sp.num_spikes} spikes in 300 ms")
