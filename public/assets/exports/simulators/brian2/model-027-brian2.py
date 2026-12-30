"""MODEL-027: Kuramoto Coupled Phase Oscillator Network
Equations and default parameters of the CORTEXIA browser model. Eight oscillators coupled all-to-all; natural frequencies are Lorentzian quantiles around f0.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-KURAMOTO-1984, REF-BREAKSPEAR-2017. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-027-brian2.py [--network]
With --network the full random network is simulated instead of the reduced model.
"""
import sys

import numpy as np
from brian2 import Hz, NeuronGroup, PoissonInput, SpikeGeneratorGroup, SpikeMonitor, StateMonitor, Synapses, defaultclock, ms, run, second, seed

PARAMETERS = {
    "K_Kuramoto": 4.0,
    "f0_Kuramoto": 10.0,
    "gamma_Kuramoto": 1.0,
}

EQUATIONS = """
dth1/dt = (0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * -5.027339492 + K_Kuramoto / 8 * (sum_s * cos(th1) - sum_c * sin(th1))))/ms : 1
dth2/dt = (0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * -1.496605763 + K_Kuramoto / 8 * (sum_s * cos(th2) - sum_c * sin(th2))))/ms : 1
dth3/dt = (0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * -0.6681786379 + K_Kuramoto / 8 * (sum_s * cos(th3) - sum_c * sin(th3))))/ms : 1
dth4/dt = (0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * -0.1989123674 + K_Kuramoto / 8 * (sum_s * cos(th4) - sum_c * sin(th4))))/ms : 1
dth5/dt = (0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * 0.1989123674 + K_Kuramoto / 8 * (sum_s * cos(th5) - sum_c * sin(th5))))/ms : 1
dth6/dt = (0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * 0.6681786379 + K_Kuramoto / 8 * (sum_s * cos(th6) - sum_c * sin(th6))))/ms : 1
dth7/dt = (0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * 1.496605763 + K_Kuramoto / 8 * (sum_s * cos(th7) - sum_c * sin(th7))))/ms : 1
dth8/dt = (0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * 5.027339492 + K_Kuramoto / 8 * (sum_s * cos(th8) - sum_c * sin(th8))))/ms : 1
sum_c = cos(th1) + cos(th2) + cos(th3) + cos(th4) + cos(th5) + cos(th6) + cos(th7) + cos(th8) : 1
sum_s = sin(th1) + sin(th2) + sin(th3) + sin(th4) + sin(th5) + sin(th6) + sin(th7) + sin(th8) : 1
R_order = sqrt(sum_c**2 + sum_s**2) / 8 : 1
"""


def simulate(duration=2000):
    defaultclock.dt = 0.5 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS)
    group.th1 = 0.3
    group.th2 = 2.1
    group.th3 = 4.4
    group.th4 = 5.9
    group.th5 = 1.2
    group.th6 = 3.3
    group.th7 = 0.8
    group.th8 = 2.7
    monitor = StateMonitor(group, ["th1","th2","th3","th4"], record=0)
    run(duration * ms)
    return monitor


DURATION = 5000  # ms


def simulate_network():
    seed(42)
    rng = np.random.default_rng(42)
    defaultclock.dt = 0.5 * ms
    N, K, f0, gamma = 100, 4.0, 10.0, 1.0
    G = NeuronGroup(N, """dtheta/dt = (omega + K/N_osc*coupling)/second : 1
        omega : 1
        coupling : 1""", method="euler", namespace=dict(K=K, N_osc=N))
    G.omega = 2 * np.pi * f0 + gamma * np.tan(np.pi * ((np.arange(N) + 0.5) / N - 0.5))
    G.theta = 2 * np.pi * rng.random(N)
    S = Synapses(G, G, "coupling_post = sin(theta_pre - theta_post) : 1 (summed)")
    S.connect()
    monitor = StateMonitor(G, "theta", record=True, dt=5*ms)
    run(DURATION * ms)
    R = np.abs(np.exp(1j * monitor.theta).mean(axis=0))
    print(f"Order parameter R at the end: {R[-1]:.3f}")
    return monitor.t / ms, R


if __name__ == "__main__":
    if "--network" in sys.argv:
        simulate_network()
        sys.exit()
    result = simulate()
    for name in ["th1","th2","th3","th4"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
