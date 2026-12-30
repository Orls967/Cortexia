"""MODEL-004: FitzHugh-Nagumo Phase-Plane Excitable Model
Equations and default parameters of the CORTEXIA browser model.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-FITZHUGH-1961, REF-NAGUMO-1962. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-004-brian2.py
"""
from brian2 import NeuronGroup, StateMonitor, defaultclock, ms, run

PARAMETERS = {
    "a_FHN": 0.7,
    "b_FHN": 0.8,
    "eps_FHN": 0.08,
    "I_amp": 0.5,
    "t_on": 0.0,
}

EQUATIONS = """
dV/dt = (V - V**3 / 3 - W + I_ext)/ms : 1
dW/dt = (eps_FHN * (V + a_FHN - b_FHN * W))/ms : 1
I_ext = int((t/ms) >= t_on)*(I_amp) + int(not ((t/ms) >= t_on))*(0) : 1
"""


def simulate(duration=200):
    defaultclock.dt = 0.05 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS)
    group.V = -1.2
    group.W = -0.625
    monitor = StateMonitor(group, ["V","W"], record=0)
    run(duration * ms)
    return monitor


if __name__ == "__main__":
    result = simulate()
    for name in ["V","W"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
