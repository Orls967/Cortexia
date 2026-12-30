"""MODEL-001: Hodgkin-Huxley Conductance-Based Membrane Model
Equations and default parameters of the CORTEXIA browser model.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-HH-1952, REF-DAYAN-2001. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-001-brian2.py
"""
from brian2 import NeuronGroup, StateMonitor, defaultclock, ms, run

PARAMETERS = {
    "C_m": 1.0,
    "g_Na_max": 120.0,
    "g_K_max": 36.0,
    "g_L": 0.3,
    "E_Na": 50.0,
    "E_K": -77.0,
    "E_L": -54.387,
    "T_celsius": 6.3,
    "I_amp": 10.0,
    "t_on": 5.0,
}

EQUATIONS = """
dV/dt = ((I_ext - g_Na_max * m**3 * h * (V - E_Na) - g_K_max * n**4 * (V - E_K) - g_L * (V - E_L)) / C_m)/ms : 1
dm/dt = (phi * (am * (1 - m) - bm * m))/ms : 1
dh/dt = (phi * (ah * (1 - h) - bh * h))/ms : 1
dn/dt = (phi * (an * (1 - n) - bn * n))/ms : 1
I_ext = int((t/ms) >= t_on)*(I_amp) + int(not ((t/ms) >= t_on))*(0) : 1
phi = 3**((T_celsius - 6.3) / 10) : 1
x_am = (V + 40) / 10 : 1
am = 1 / exprel(-x_am) : 1
bm = 4 * exp(-(V + 65) / 18) : 1
ah = 0.07 * exp(-(V + 65) / 20) : 1
bh = 1 / (1 + exp(-(V + 35) / 10)) : 1
x_ln = (V + 55) / 10 : 1
ln = 1 / exprel(-x_ln) : 1
an = 0.1 * ln : 1
bn = 0.125 * exp(-(V + 65) / 80) : 1
"""


def simulate(duration=50):
    defaultclock.dt = 0.01 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS)
    group.V = -65
    group.m = 0.05293
    group.h = 0.59612
    group.n = 0.31768
    monitor = StateMonitor(group, ["V","m","h","n"], record=0)
    run(duration * ms)
    return monitor


if __name__ == "__main__":
    result = simulate()
    for name in ["V","m","h","n"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
