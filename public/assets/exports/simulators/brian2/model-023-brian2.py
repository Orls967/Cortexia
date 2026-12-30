"""CORTEXIA v1.0.0 — Brian2 Simulator Export
Model: MODEL-023 — Rate-Based Hebbian, Oja PCA & BCM Plasticity Model
Family: FAM-13 (Rate & Homeostatic Plasticity) | Scale: L4
References: REF-OJA-1982, REF-BCM-1982, REF-DAYAN-2001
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

defaultclock.dt = 1.0 * ms

tau_plus = 18.0 * ms
tau_minus = 22.0 * ms

eqs = """
dA_pre/dt = -A_pre / tau_plus : 1
dA_post/dt = -A_post / tau_minus : 1
dw/dt = (0.012 * A_pre - 0.0105 * A_post) / (100 * ms) : 1
"""


def run_simulation(duration_ms: float = 250.0):
    G = NeuronGroup(1, eqs, method="exact")
    G.A_pre = 1.0
    G.A_post = 0.65
    G.w = 0.5
    mon = StateMonitor(G, ["w", "A_pre", "A_post"], record=True)
    run(duration_ms * ms)
    return mon


if __name__ == "__main__":
    mon = run_simulation()
    print(f"MODEL-023: final synaptic weight w={float(mon.w[0][-1]):.4f}")
