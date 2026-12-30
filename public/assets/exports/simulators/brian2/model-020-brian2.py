"""MODEL-020: Feedforward Spiking Cascade / Synfire Network
Equations and default parameters of the CORTEXIA browser model. Reduced chain: one representative neuron per layer (4 layers) that receives the mean synchronous volley of the previous layer.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-DAYAN-2001, REF-GERSTNER-2014. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-020-brian2.py [--network]
With --network the full random network is simulated instead of the reduced model.
"""
import sys

import numpy as np
from brian2 import Hz, NeuronGroup, PoissonInput, SpikeGeneratorGroup, SpikeMonitor, StateMonitor, Synapses, defaultclock, ms, run, second, seed

PARAMETERS = {
    "p_ff_SNN": 0.25,
    "J_ff_SNN": 0.4,
    "M_layer": 150.0,
    "bg_mean": 8.0,
    "delay_ff": 1.5,
    "E_L": -70.0,
    "V_th": -55.0,
    "V_reset": -70.0,
    "tau_m": 20.0,
    "tau_ref": 2.0,
}

EQUATIONS = """
dV1/dt = (rate_V1)/ms : 1
dt_ref1/dt = (0)/ms : 1
dt_arr1/dt = (0)/ms : 1
dt_fire1/dt = (0)/ms : 1
dV2/dt = (rate_V2)/ms : 1
dt_ref2/dt = (0)/ms : 1
dt_arr2/dt = (0)/ms : 1
dt_fire2/dt = (0)/ms : 1
dV3/dt = (rate_V3)/ms : 1
dt_ref3/dt = (0)/ms : 1
dt_arr3/dt = (0)/ms : 1
dt_fire3/dt = (0)/ms : 1
dV4/dt = (rate_V4)/ms : 1
dt_ref4/dt = (0)/ms : 1
dt_arr4/dt = (0)/ms : 1
dt_fire4/dt = (0)/ms : 1
volley = p_ff_SNN * M_layer * J_ff_SNN : 1
rate_V1 = int((t/ms) < t_ref1)*(0) + int(not ((t/ms) < t_ref1))*((E_L + bg_mean - V1) / tau_m) : 1
rate_V2 = int((t/ms) < t_ref2)*(0) + int(not ((t/ms) < t_ref2))*((E_L + bg_mean - V2) / tau_m) : 1
rate_V3 = int((t/ms) < t_ref3)*(0) + int(not ((t/ms) < t_ref3))*((E_L + bg_mean - V3) / tau_m) : 1
rate_V4 = int((t/ms) < t_ref4)*(0) + int(not ((t/ms) < t_ref4))*((E_L + bg_mean - V4) / tau_m) : 1
"""

# Discontinuous events: name -> (condition, statements)
EVENTS = {
    "event_1": ("(t/ms) >= t_arr1", """V1 = V1 + volley
        t_arr1 = 1000000"""),
    "event_2": ("V1 > V_th", """V1 = V_reset
        t_ref1 = (t/ms) + tau_ref
        t_fire1 = (t/ms)
        t_arr2 = (t/ms) + delay_ff"""),
    "event_3": ("(t/ms) >= t_arr2", """V2 = V2 + volley
        t_arr2 = 1000000"""),
    "event_4": ("V2 > V_th", """V2 = V_reset
        t_ref2 = (t/ms) + tau_ref
        t_fire2 = (t/ms)
        t_arr3 = (t/ms) + delay_ff"""),
    "event_5": ("(t/ms) >= t_arr3", """V3 = V3 + volley
        t_arr3 = 1000000"""),
    "event_6": ("V3 > V_th", """V3 = V_reset
        t_ref3 = (t/ms) + tau_ref
        t_fire3 = (t/ms)
        t_arr4 = (t/ms) + delay_ff"""),
    "event_7": ("(t/ms) >= t_arr4", """V4 = V4 + volley
        t_arr4 = 1000000"""),
    "event_8": ("V4 > V_th", """V4 = V_reset
        t_ref4 = (t/ms) + tau_ref
        t_fire4 = (t/ms)"""),
}


def simulate(duration=120):
    defaultclock.dt = 0.1 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS, events={name: condition for name, (condition, _) in EVENTS.items()})
    group.V1 = -62
    group.t_ref1 = 0
    group.t_arr1 = 50
    group.t_fire1 = -1
    group.V2 = -62
    group.t_ref2 = 0
    group.t_arr2 = 1000000
    group.t_fire2 = -1
    group.V3 = -62
    group.t_ref3 = 0
    group.t_arr3 = 1000000
    group.t_fire3 = -1
    group.V4 = -62
    group.t_ref4 = 0
    group.t_arr4 = 1000000
    group.t_fire4 = -1
    for name, (_, statements) in EVENTS.items():
        group.run_on_event(name, statements)
    monitor = StateMonitor(group, ["V1","t_ref1","t_arr1","t_fire1"], record=0)
    run(duration * ms)
    return monitor


DURATION = 120  # ms


def simulate_network():
    seed(42)
    rng = np.random.default_rng(42)
    defaultclock.dt = 0.1 * ms
    layers, M, J, p_ff, g_ffi, mu, sigma = 8, 150, 0.4, 0.25, 2.0, 8.0, 2.0
    MI = M // 4  # feed-forward inhibitory neurons per layer
    eqs = "dV/dt = (-70 + mu - V)/(20*ms) + sigma*sqrt(2/(20*ms))*xi : 1 (unless refractory)"
    cell = dict(threshold="V > -55", reset="V = -70", refractory=2*ms, method="euler", namespace=dict(mu=mu, sigma=sigma))
    G, inh = NeuronGroup(layers * M, eqs, **cell), NeuronGroup(layers * MI, eqs, **cell)
    G.V = -62 + sigma * rng.standard_normal(layers * M)
    inh.V = -62 + sigma * rng.standard_normal(layers * MI)
    packet = SpikeGeneratorGroup(120, np.arange(120), np.round(50 + rng.standard_normal(120), 1) * ms)
    start = Synapses(packet, G, on_pre="V_post += 100")
    start.connect(j="i")
    ff = Synapses(G, G, on_pre="V_post += J", delay=1.5*ms, namespace=dict(J=J))
    ff.connect("j // M == i // M + 1", p=p_ff, namespace=dict(M=M))
    to_inh = Synapses(G, inh, on_pre="V_post += J", delay=1.5*ms, namespace=dict(J=J))
    to_inh.connect("j // MI == i // M + 1", p=p_ff, namespace=dict(M=M, MI=MI))
    ffi = Synapses(inh, G, on_pre="V_post -= g_ffi*J", delay=1.0*ms, namespace=dict(J=J, g_ffi=g_ffi))
    ffi.connect("i // MI == j // M and i // MI > 0", p=0.5, namespace=dict(M=M, MI=MI))
    spikes = SpikeMonitor(G)
    run(DURATION * ms)
    print(f"{spikes.num_spikes} spikes, mean rate {spikes.num_spikes / G.N / DURATION * 1000:.2f} Hz")
    return spikes


if __name__ == "__main__":
    if "--network" in sys.argv:
        simulate_network()
        sys.exit()
    result = simulate()
    for name in ["V1","t_ref1","t_arr1","t_fire1"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
