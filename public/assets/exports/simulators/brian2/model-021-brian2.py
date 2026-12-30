"""MODEL-021: Brunel Sparse Balanced Recurrent E/I Spiking Network
Equations and default parameters of the CORTEXIA browser model. One neuron of the network with the mean external drive and no recurrent input. The full random network is in the Brian2 export.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-BRUNEL-2000, REF-VANVREESWIJK-1996. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-021-brian2.py [--network]
With --network the full random network is simulated instead of the reduced model.
"""
import sys

import numpy as np
from brian2 import Hz, NeuronGroup, PoissonInput, SpikeGeneratorGroup, SpikeMonitor, StateMonitor, Synapses, defaultclock, ms, run, second, seed

PARAMETERS = {
    "eta_Brunel": 2.0,
    "tau_m": 20.0,
    "V_th": 20.0,
    "V_reset": 10.0,
    "tau_ref": 2.0,
}

EQUATIONS = """
dV/dt = (rate_V)/ms : 1
dt_ref_end/dt = (0)/ms : 1
dn_spikes/dt = (0)/ms : 1
rate_V = int((t/ms) < t_ref_end)*(0) + int(not ((t/ms) < t_ref_end))*((eta_Brunel * V_th - V) / tau_m) : 1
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
    group.V = 10
    group.t_ref_end = 0
    group.n_spikes = 0
    for name, (_, statements) in EVENTS.items():
        group.run_on_event(name, statements)
    monitor = StateMonitor(group, ["V","t_ref_end","n_spikes"], record=0)
    run(duration * ms)
    return monitor


DURATION = 1000  # ms


def simulate_network():
    seed(42)
    rng = np.random.default_rng(42)
    defaultclock.dt = 0.1 * ms
    N, epsilon, J, g, eta, theta, tau = 3000, 0.1, 0.42, 5.0, 2.0, 20.0, 20.0
    NE = int(0.8 * N)
    CE, CI = int(epsilon * NE), int(epsilon * (N - NE))
    def fixed_in_degree(sources, targets, k):
        """k random sources for every target, never the neuron itself."""
        pre = [rng.choice(sources[sources != post], k, replace=False) for post in targets]
        return np.concatenate(pre), np.repeat(targets, k)

    G = NeuronGroup(N, "dV/dt = -V/(20*ms) : 1 (unless refractory)", threshold="V >= 20", reset="V = 10", refractory=2*ms, method="exact")
    G.V = 10 + 10 * rng.random(N)
    everyone = np.arange(N)
    exc = Synapses(G, G, on_pre="V_post += J", delay=1.5*ms, namespace=dict(J=J))
    pre, post = fixed_in_degree(everyone[:NE], everyone, CE)
    exc.connect(i=pre, j=post)
    inh = Synapses(G, G, on_pre="V_post -= g*J", delay=1.5*ms, namespace=dict(J=J, g=g))
    pre, post = fixed_in_degree(everyone[NE:], everyone, CI)
    inh.connect(i=pre, j=post)
    external = PoissonInput(G, "V", N=CE, rate=eta * theta / (J * CE * tau) / ms, weight=J)
    spikes = SpikeMonitor(G)
    run(DURATION * ms)
    print(f"{spikes.num_spikes} spikes, mean rate {spikes.num_spikes / G.N / DURATION * 1000:.2f} Hz")
    return spikes


if __name__ == "__main__":
    if "--network" in sys.argv:
        simulate_network()
        sys.exit()
    result = simulate()
    for name in ["V","t_ref_end","n_spikes"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
