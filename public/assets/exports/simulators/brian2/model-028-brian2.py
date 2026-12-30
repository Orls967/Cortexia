"""MODEL-028: Connectome Graph Diffusion & Structural-to-Functional Model
Equations and default parameters of the CORTEXIA browser model. Ring lattice of 10 regions (4 neighbours each) without noise: decay of a pulse given to region 1.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-SANZ-LEON-2013, REF-RUBINOV-2010, REF-BREAKSPEAR-2017. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-028-brian2.py [--network]
With --network the full random network is simulated instead of the reduced model.
"""
import sys

import numpy as np
from brian2 import Hz, NeuronGroup, PoissonInput, SpikeGeneratorGroup, SpikeMonitor, StateMonitor, Synapses, defaultclock, ms, run, second, seed

PARAMETERS = {
    "G_Connectome": 0.65,
    "tau_x": 20.0,
}

EQUATIONS = """
dx1/dt = ((-x1 + G_Connectome * 0.25 * (x2 + x3 + x9 + x10)) / tau_x)/ms : 1
dx2/dt = ((-x2 + G_Connectome * 0.25 * (x3 + x4 + x10 + x1)) / tau_x)/ms : 1
dx3/dt = ((-x3 + G_Connectome * 0.25 * (x4 + x5 + x1 + x2)) / tau_x)/ms : 1
dx4/dt = ((-x4 + G_Connectome * 0.25 * (x5 + x6 + x2 + x3)) / tau_x)/ms : 1
dx5/dt = ((-x5 + G_Connectome * 0.25 * (x6 + x7 + x3 + x4)) / tau_x)/ms : 1
dx6/dt = ((-x6 + G_Connectome * 0.25 * (x7 + x8 + x4 + x5)) / tau_x)/ms : 1
dx7/dt = ((-x7 + G_Connectome * 0.25 * (x8 + x9 + x5 + x6)) / tau_x)/ms : 1
dx8/dt = ((-x8 + G_Connectome * 0.25 * (x9 + x10 + x6 + x7)) / tau_x)/ms : 1
dx9/dt = ((-x9 + G_Connectome * 0.25 * (x10 + x1 + x7 + x8)) / tau_x)/ms : 1
dx10/dt = ((-x10 + G_Connectome * 0.25 * (x1 + x2 + x8 + x9)) / tau_x)/ms : 1

"""


def simulate(duration=300):
    defaultclock.dt = 0.5 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS)
    group.x1 = 1
    group.x2 = 0
    group.x3 = 0
    group.x4 = 0
    group.x5 = 0
    group.x6 = 0
    group.x7 = 0
    group.x8 = 0
    group.x9 = 0
    group.x10 = 0
    monitor = StateMonitor(group, ["x1","x2","x3","x4"], record=0)
    run(duration * ms)
    return monitor


DURATION = 20000  # ms


def simulate_network():
    seed(42)
    rng = np.random.default_rng(42)
    defaultclock.dt = 0.5 * ms
    N, gain, sigma, tau = 68, 0.65, 0.1, 20.0  # ring lattice, 4 neighbours per region
    G = NeuronGroup(N, """dx/dt = (-x + gain*total)/(tau*ms) + sigma/tau*xi/sqrt(ms) : 1
        total : 1""", method="euler", namespace=dict(gain=gain, sigma=sigma, tau=tau))
    S = Synapses(G, G, "total_post = 0.25*x_pre : 1 (summed)")
    S.connect("abs(abs(i - j) - N_pre/2) >= N_pre/2 - 2 and i != j")
    monitor = StateMonitor(G, "x", record=True, dt=2*ms)
    run(DURATION * ms)
    fc = np.corrcoef(monitor.x[:, 100:])
    print(f"Correlation of neighbours {np.mean([fc[k, (k + 1) % N] for k in range(N)]):.3f}, of opposite regions {np.mean([fc[k, (k + N // 2) % N] for k in range(N)]):.3f}")
    return fc


if __name__ == "__main__":
    if "--network" in sys.argv:
        simulate_network()
        sys.exit()
    result = simulate()
    for name in ["x1","x2","x3","x4"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
