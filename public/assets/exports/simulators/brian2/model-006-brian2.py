"""MODEL-006: Conductance-Based Leaky Integrate-and-Fire (COBA-LIF)
Equations and default parameters of the CORTEXIA browser model. The random spike trains of the app are replaced by their mean input, so the result is deterministic.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-DESTEXHE-1994, REF-GERSTNER-2014. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-006-brian2.py [--network]
With --network the full random network is simulated instead of the reduced model.
"""
import sys

import numpy as np
from brian2 import Hz, NeuronGroup, PoissonInput, SpikeGeneratorGroup, SpikeMonitor, StateMonitor, Synapses, defaultclock, ms, run, second, seed

PARAMETERS = {
    "C_m_COBA": 200.0,
    "g_L_COBA": 10.0,
    "E_L": -70.0,
    "V_th": -50.0,
    "V_reset": -65.0,
    "tau_ref": 2.0,
    "E_E": 0.0,
    "E_I": -75.0,
    "tau_E": 5.0,
    "tau_I": 10.0,
    "w_E": 0.6,
    "w_I": 2.0,
    "rate_E": 3000.0,
    "rate_I": 600.0,
}

EQUATIONS = """
dV/dt = (rate_V)/ms : 1
dgE/dt = (-gE / tau_E + w_E * rate_E * 0.001)/ms : 1
dgI/dt = (-gI / tau_I + w_I * rate_I * 0.001)/ms : 1
dt_ref_end/dt = (0)/ms : 1
dn_spikes/dt = (0)/ms : 1
rate_V = int((t/ms) < t_ref_end)*(0) + int(not ((t/ms) < t_ref_end))*((-g_L_COBA * (V - E_L) - gE * (V - E_E) - gI * (V - E_I)) / C_m_COBA) : 1
"""

# Discontinuous events: name -> (condition, statements)
EVENTS = {
    "event_1": ("V > V_th", """V = V_reset
        t_ref_end = (t/ms) + tau_ref
        n_spikes = n_spikes + 1"""),
}


def simulate(duration=1000):
    defaultclock.dt = 0.1 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS, events={name: condition for name, (condition, _) in EVENTS.items()})
    group.V = -70
    group.gE = 0
    group.gI = 0
    group.t_ref_end = 0
    group.n_spikes = 0
    for name, (_, statements) in EVENTS.items():
        group.run_on_event(name, statements)
    monitor = StateMonitor(group, ["V","gE","gI","t_ref_end"], record=0)
    run(duration * ms)
    return monitor


DURATION = 1000  # ms


def simulate_network():
    seed(42)
    rng = np.random.default_rng(42)
    defaultclock.dt = 0.1 * ms
    G = NeuronGroup(1, """dV/dt = (-10*(V + 70) - gE*V - gI*(V + 75))/200/ms : 1 (unless refractory)
        dgE/dt = -gE/(5*ms) : 1
        dgI/dt = -gI/(10*ms) : 1""", threshold="V > -50", reset="V = -65", refractory=2*ms, method="euler")
    G.V = -70
    excitation = PoissonInput(G, "gE", N=100, rate=30*Hz, weight=0.6)
    inhibition = PoissonInput(G, "gI", N=100, rate=6*Hz, weight=2.0)
    spikes = SpikeMonitor(G)
    run(DURATION * ms)
    print(f"{spikes.num_spikes} spikes, mean rate {spikes.num_spikes / G.N / DURATION * 1000:.2f} Hz")
    return spikes


if __name__ == "__main__":
    if "--network" in sys.argv:
        simulate_network()
        sys.exit()
    result = simulate()
    for name in ["V","gE","gI","t_ref_end"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
