"""MODEL-017: Wilson-Cowan Excitatory-Inhibitory Population Model
Equations and default parameters of the CORTEXIA browser model.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-WILSON-COWAN-1972. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-017-brian2.py
"""
from brian2 import NeuronGroup, StateMonitor, defaultclock, ms, run

PARAMETERS = {
    "w_EE_WC": 16.0,
    "w_EI_WC": 12.0,
    "w_IE_WC": 15.0,
    "w_II": 3.0,
    "P_ext_WC": 1.25,
    "Q_ext": 0.0,
    "tau_E": 10.0,
    "tau_I": 20.0,
    "a_E": 1.3,
    "theta_E": 4.0,
    "a_I": 2.0,
    "theta_I": 3.7,
    "r_E": 1.0,
    "r_I": 1.0,
}

EQUATIONS = """
drE/dt = ((-rE + (1 - r_E * rE) * S_E) / tau_E)/ms : 1
drI/dt = ((-rI + (1 - r_I * rI) * S_I) / tau_I)/ms : 1
S_E = 1 / (1 + exp(-a_E * (w_EE_WC * rE - w_EI_WC * rI + P_ext_WC - theta_E))) - 1 / (1 + exp(a_E * theta_E)) : 1
S_I = 1 / (1 + exp(-a_I * (w_IE_WC * rE - w_II * rI + Q_ext - theta_I))) - 1 / (1 + exp(a_I * theta_I)) : 1
"""


def simulate(duration=500):
    defaultclock.dt = 0.1 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS)
    group.rE = 0.1
    group.rI = 0.05
    monitor = StateMonitor(group, ["rE","rI"], record=0)
    run(duration * ms)
    return monitor


if __name__ == "__main__":
    result = simulate()
    for name in ["rE","rI"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
