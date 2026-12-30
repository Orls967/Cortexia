"""CORTEXIA v1.0.0 — Brian2 Simulator Export
Model: MODEL-028 — Connectome Graph Diffusion & Structural-to-Functional Model
Family: FAM-16 (Coupled Neural Oscillators & Graphs) | Scale: L8
References: REF-SANZ-LEON-2013, REF-RUBINOV-2010, REF-BREAKSPEAR-2017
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

eqs = """
dtheta/dt = omega + (2.4 / (1000 * ms)) * sin(phi_mean - theta) : 1
omega : Hz
phi_mean : 1
"""


def run_simulation(n_nodes: int = 68, duration_ms: float = 1000.0):
    G = NeuronGroup(n_nodes, eqs, method="rk4")
    G.theta = "rand() * 2 * pi"
    G.omega = "(9.5 + rand()) * 2 * pi * Hz"
    G.phi_mean = 0.0
    mon = StateMonitor(G, ["theta"], record=True)
    run(duration_ms * ms)
    return mon


if __name__ == "__main__":
    mon = run_simulation()
    print(f"MODEL-028: simulated {mon.theta.shape[0]} DK68 cortical oscillators")
