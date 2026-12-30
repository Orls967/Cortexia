"""CORTEXIA v1.0.0 — Brian2 Simulator Export
Model: MODEL-021 — Brunel Sparse Balanced Recurrent E/I Spiking Network
Family: FAM-12 (Spiking Neural Networks (SNN)) | Scale: L5
References: REF-BRUNEL-2000, REF-VANVREESWIJK-1996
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

defaultclock.dt = 0.1 * ms

tau_E = 10.0 * ms
tau_I = 14.0 * ms

eqs = """
dE/dt = (-E + (1 - E) / (1 + exp(-1.3 * (16 * E - 12 * I + 2.6 - 4.0)))) / tau_E : 1
dI/dt = (-I + (1 - I) / (1 + exp(-1.3 * (15 * E - 3 * I + 0.2 - 4.0)))) / tau_I : 1
"""


def run_simulation(duration_ms: float = 500.0):
    G = NeuronGroup(1, eqs, method="rk4")
    G.E = 0.12
    G.I = 0.08
    mon = StateMonitor(G, ["E", "I"], record=True)
    run(duration_ms * ms)
    return mon


if __name__ == "__main__":
    mon = run_simulation()
    print(f"MODEL-021: final E={float(mon.E[0][-1]):.3f}, I={float(mon.I[0][-1]):.3f}")
