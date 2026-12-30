"""CORTEXIA v1.0.0 — Brian2 Simulator Export
Model: MODEL-004 — FitzHugh-Nagumo Phase-Plane Excitable Model
Family: FAM-03 (Phase-Plane Reduced Excitable) | Scale: L3
References: REF-FITZHUGH-1961, REF-NAGUMO-1962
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

eqs = """
dv/dt = (v - v**3 / 3.0 - w + I_ext) / (1.0 * ms) : 1
dw/dt = (v + 0.7 - 0.8 * w) / (12.5 * ms) : 1
I_ext : 1
"""


def run_simulation(duration_ms: float = 200.0):
    G = NeuronGroup(1, eqs, method="rk4")
    G.v = -1.2
    G.w = -0.62
    G.I_ext = 0.55
    mon = StateMonitor(G, ["v", "w"], record=True)
    run(duration_ms * ms)
    return mon


if __name__ == "__main__":
    mon = run_simulation()
    print(f"MODEL-004: max v={float(mon.v[0].max()):.3f}")
