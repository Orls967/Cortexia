"""MODEL-018: Jansen-Rit Cortical Column Neural Mass Model
Equations and default parameters of the CORTEXIA browser model. The random pulse input is replaced by its mean, p_mean. EEG signal = y1 - y2.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-JANSEN-RIT-1995, REF-BUZSAKI-2012. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-018-brian2.py
"""
from brian2 import NeuronGroup, StateMonitor, defaultclock, ms, run

PARAMETERS = {
    "A_JR": 3.25,
    "B_JR": 22.0,
    "C_JR": 135.0,
    "a_rate": 100.0,
    "b_rate": 50.0,
    "p_mean": 220.0,
    "v0": 6.0,
    "e0": 2.5,
    "r_slope": 0.56,
}

EQUATIONS = """
dy0/dt = (0.001 * y3)/ms : 1
dy1/dt = (0.001 * y4)/ms : 1
dy2/dt = (0.001 * y5)/ms : 1
dy3/dt = (0.001 * (A_JR * a_rate * S_pyr - 2 * a_rate * y3 - a_rate**2 * y0))/ms : 1
dy4/dt = (0.001 * (A_JR * a_rate * (p_mean + 0.8 * C_JR * S_exc) - 2 * a_rate * y4 - a_rate**2 * y1))/ms : 1
dy5/dt = (0.001 * (B_JR * b_rate * 0.25 * C_JR * S_inh - 2 * b_rate * y5 - b_rate**2 * y2))/ms : 1
S_pyr = 2 * e0 / (1 + exp(r_slope * (v0 - (y1 - y2)))) : 1
S_exc = 2 * e0 / (1 + exp(r_slope * (v0 - C_JR * y0))) : 1
S_inh = 2 * e0 / (1 + exp(r_slope * (v0 - 0.25 * C_JR * y0))) : 1
"""


def simulate(duration=3000):
    defaultclock.dt = 0.5 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS)
    group.y0 = 0
    group.y1 = 0
    group.y2 = 0
    group.y3 = 0
    group.y4 = 0
    group.y5 = 0
    monitor = StateMonitor(group, ["y0","y1","y2","y3"], record=0)
    run(duration * ms)
    return monitor


if __name__ == "__main__":
    result = simulate()
    for name in ["y0","y1","y2","y3"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
