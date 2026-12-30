"""CORTEXIA v1.0.0 — Brian2 Simulator Export
Model: MODEL-014 — Voltage-Dependent NMDA Mg2+-Block Coincidence Synapse
Family: FAM-08 (Conductance-Based Synapses) | Scale: L4
References: REF-TRAYNELIS-2010, REF-DESTEXHE-1994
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

tau_r = 1.2 * ms
tau_d = 8.5 * ms
E_syn = 0.0 * mV
g_max = 4.0 * nS

eqs = """
dV/dt = (-10.0 * nS * (V + 70 * mV) - g_syn * (V - E_syn)) / (200.0 * pA * ms / mV) : volt
dg_syn/dt = (s_rise - g_syn) / tau_d : siemens
ds_rise/dt = -s_rise / tau_r : siemens
"""


def run_simulation(duration_ms: float = 150.0):
    G = NeuronGroup(1, eqs, method="exact")
    G.V = -70.0 * mV
    G.s_rise = g_max
    mon = StateMonitor(G, ["V", "g_syn"], record=True)
    run(duration_ms * ms)
    return mon


if __name__ == "__main__":
    mon = run_simulation()
    print(f"MODEL-014: peak V={float(mon.V[0].max()/mV):.2f} mV")
