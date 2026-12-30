"""MODEL-025: Multiplicative Homeostatic Synaptic Scaling Model
Equations and default parameters of the CORTEXIA browser model.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-TURRIGIANO-2008. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-025-brian2.py
"""
from brian2 import NeuronGroup, StateMonitor, defaultclock, ms, run

PARAMETERS = {
    "r_target_Homeo": 5.0,
    "tau_H_Homeo": 5000.0,
    "tau_r": 1000.0,
    "gamma_H": 0.25,
    "x_in": 1.25,
    "input_scale": 0.5,
    "t_perturb": 5000.0,
}

EQUATIONS = """
dr_bar/dt = ((rate - r_bar) / tau_r)/ms : 1
dw1/dt = (err * w1)/ms : 1
dw2/dt = (err * w2)/ms : 1
dw3/dt = (err * w3)/ms : 1
dw4/dt = (err * w4)/ms : 1
dw5/dt = (err * w5)/ms : 1
dw6/dt = (err * w6)/ms : 1
dw7/dt = (err * w7)/ms : 1
dw8/dt = (err * w8)/ms : 1
gain = int((t/ms) >= t_perturb)*(input_scale) + int(not ((t/ms) >= t_perturb))*(1) : 1
rate = x_in * gain * (w1 + w2 + w3 + w4 + w5 + w6 + w7 + w8) : 1
err = gamma_H * (r_target_Homeo - r_bar) / tau_H_Homeo : 1
"""


def simulate(duration=60000):
    defaultclock.dt = 10 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS)
    group.r_bar = 5
    group.w1 = 0.2
    group.w2 = 0.285714286
    group.w3 = 0.371428571
    group.w4 = 0.457142857
    group.w5 = 0.542857143
    group.w6 = 0.628571429
    group.w7 = 0.714285714
    group.w8 = 0.8
    monitor = StateMonitor(group, ["r_bar","w1","w2","w3"], record=0)
    run(duration * ms)
    return monitor


if __name__ == "__main__":
    result = simulate()
    for name in ["r_bar","w1","w2","w3"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
