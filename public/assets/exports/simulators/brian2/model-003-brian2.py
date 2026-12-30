"""MODEL-003: Connor-Stevens Transient A-Current Conductance Model
Equations and default parameters of the CORTEXIA browser model.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-DAYAN-2001. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-003-brian2.py
"""
from brian2 import NeuronGroup, StateMonitor, defaultclock, ms, run

PARAMETERS = {
    "g_A_max": 47.7,
    "E_A": -75.0,
    "g_Na_CS": 120.0,
    "g_K_CS": 20.0,
    "g_L_CS": 0.3,
    "C_m_CS": 1.0,
    "E_Na_CS": 55.0,
    "E_K_CS": -72.0,
    "E_L_CS": -17.0,
    "I_amp": 12.0,
    "t_on": 20.0,
}

EQUATIONS = """
dV/dt = ((I_ext - g_Na_CS * m**3 * h * (V - E_Na_CS) - g_K_CS * n**4 * (V - E_K_CS) - g_A_max * a**3 * b * (V - E_A) - g_L_CS * (V - E_L_CS)) / C_m_CS)/ms : 1
dm/dt = (am * (1 - m) - bm * m)/ms : 1
dh/dt = (ah * (1 - h) - bh * h)/ms : 1
dn/dt = (an * (1 - n) - bn * n)/ms : 1
da/dt = ((a_ss - a) / tau_a)/ms : 1
db/dt = ((b_ss - b) / tau_b)/ms : 1
I_ext = int((t/ms) >= t_on)*(I_amp) + int(not ((t/ms) >= t_on))*(0) : 1
x_lm = 0.1 * (V + 29.7) : 1
lm = 1 / exprel(-x_lm) : 1
am = 3.8 * lm : 1
bm = 15.2 * exp(-0.0556 * (V + 54.7)) : 1
ah = 0.266 * exp(-0.05 * (V + 48)) : 1
bh = 3.8 / (1 + exp(-0.1 * (V + 18))) : 1
x_ln = 0.1 * (V + 45.7) : 1
ln = 1 / exprel(-x_ln) : 1
an = 0.2 * ln : 1
bn = 0.25 * exp(-0.0125 * (V + 55.7)) : 1
a_ss = (0.0761 * exp(0.0314 * (V + 94.22)) / (1 + exp(0.0346 * (V + 1.17))))**(1 / 3) : 1
tau_a = 0.3632 + 1.158 / (1 + exp(0.0497 * (V + 55.96))) : 1
b_ss = (1 / (1 + exp(0.0688 * (V + 53.3))))**4 : 1
tau_b = 1.24 + 2.678 / (1 + exp(0.0624 * (V + 50))) : 1
"""


def simulate(duration=300):
    defaultclock.dt = 0.01 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS)
    group.V = -68
    group.m = 0.010041258
    group.h = 0.96602141
    group.n = 0.15562712
    group.a = 0.54031151
    group.b = 0.28913062
    monitor = StateMonitor(group, ["V","m","h","n"], record=0)
    run(duration * ms)
    return monitor


if __name__ == "__main__":
    result = simulate()
    for name in ["V","m","h","n"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
