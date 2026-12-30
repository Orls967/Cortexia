"""MODEL-023: Rate-Based Hebbian, Oja PCA & BCM Plasticity Model
Equations and default parameters of the CORTEXIA browser model. Oja's rule averaged over the input distribution: the random inputs enter through their covariance matrix.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-OJA-1982, REF-BCM-1982, REF-DAYAN-2001. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-023-brian2.py
"""
from brian2 import NeuronGroup, StateMonitor, defaultclock, ms, run

PARAMETERS = {
    "alpha_Oja": 1.0,
    "tau_w": 500.0,
    "rho_in": 0.8,
    "sigma_1": 1.0,
    "sigma_2": 0.7,
}

EQUATIONS = """
dw1/dt = ((Cw1 - alpha_Oja * y2_mean * w1) / tau_w)/ms : 1
dw2/dt = ((Cw2 - alpha_Oja * y2_mean * w2) / tau_w)/ms : 1
C12 = rho_in * sigma_1 * sigma_2 : 1
Cw1 = sigma_1**2 * w1 + C12 * w2 : 1
Cw2 = C12 * w1 + sigma_2**2 * w2 : 1
y2_mean = w1 * Cw1 + w2 * Cw2 : 1
"""


def simulate(duration=20000):
    defaultclock.dt = 1 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS)
    group.w1 = 0.5
    group.w2 = 0.2
    monitor = StateMonitor(group, ["w1","w2"], record=0)
    run(duration * ms)
    return monitor


if __name__ == "__main__":
    result = simulate()
    for name in ["w1","w2"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
