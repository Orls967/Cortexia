"""MODEL-002: Morris-Lecar Ca2+/K+ Conductance Model
Equations and default parameters of the CORTEXIA browser model.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-MORRIS-LECAR-1981, REF-GERSTNER-2014. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-002-brian2.py
"""
from brian2 import NeuronGroup, StateMonitor, defaultclock, ms, run

PARAMETERS = {
    "C_m_ML": 20.0,
    "g_Ca_ML": 4.4,
    "g_K_ML": 8.0,
    "g_L_ML": 2.0,
    "E_Ca": 120.0,
    "E_K_ML": -84.0,
    "E_L_ML": -60.0,
    "V_1": -1.2,
    "V_2": 18.0,
    "V_3": 2.0,
    "V_4": 30.0,
    "phi_ML": 0.04,
    "I_amp": 100.0,
    "t_on": 20.0,
}

EQUATIONS = """
dV/dt = ((I_ext - g_Ca_ML * m_ss * (V - E_Ca) - g_K_ML * W * (V - E_K_ML) - g_L_ML * (V - E_L_ML)) / C_m_ML)/ms : 1
dW/dt = (phi_ML * (w_ss - W) * w_speed)/ms : 1
I_ext = int((t/ms) >= t_on)*(I_amp) + int(not ((t/ms) >= t_on))*(0) : 1
m_ss = 0.5 * (1 + tanh((V - V_1) / V_2)) : 1
w_ss = 0.5 * (1 + tanh((V - V_3) / V_4)) : 1
w_speed = cosh((V - V_3) / (2 * V_4)) : 1
"""


def simulate(duration=600):
    defaultclock.dt = 0.05 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS)
    group.V = -60
    group.W = 0.0149
    monitor = StateMonitor(group, ["V","W"], record=0)
    run(duration * ms)
    return monitor


if __name__ == "__main__":
    result = simulate()
    for name in ["V","W"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
