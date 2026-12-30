"""MODEL-010: Passive Cable & Multi-Compartment Rall Dendritic Model
Equations and default parameters of the CORTEXIA browser model. Unbranched cable with 10 compartments; current enters at V1.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-RALL-1962, REF-DAYAN-2001. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-010-brian2.py
"""
from brian2 import NeuronGroup, StateMonitor, defaultclock, ms, run

PARAMETERS = {
    "lambda_cable": 250.0,
    "length_um": 500.0,
    "tau_m": 20.0,
    "R_inf": 100.0,
    "E_L": -70.0,
    "I_amp": 100.0,
    "t_on": 5.0,
}

EQUATIONS = """
dV1/dt = ((-(0.5 * g_leak) * (V1 - E_L) + g_axial * (V2 - V1) + I_ext) / (tau_m * (0.5 * g_leak)))/ms : 1
dV2/dt = ((-g_leak * (V2 - E_L) + g_axial * (V1 - V2) + g_axial * (V3 - V2)) / (tau_m * g_leak))/ms : 1
dV3/dt = ((-g_leak * (V3 - E_L) + g_axial * (V2 - V3) + g_axial * (V4 - V3)) / (tau_m * g_leak))/ms : 1
dV4/dt = ((-g_leak * (V4 - E_L) + g_axial * (V3 - V4) + g_axial * (V5 - V4)) / (tau_m * g_leak))/ms : 1
dV5/dt = ((-g_leak * (V5 - E_L) + g_axial * (V4 - V5) + g_axial * (V6 - V5)) / (tau_m * g_leak))/ms : 1
dV6/dt = ((-g_leak * (V6 - E_L) + g_axial * (V5 - V6) + g_axial * (V7 - V6)) / (tau_m * g_leak))/ms : 1
dV7/dt = ((-g_leak * (V7 - E_L) + g_axial * (V6 - V7) + g_axial * (V8 - V7)) / (tau_m * g_leak))/ms : 1
dV8/dt = ((-g_leak * (V8 - E_L) + g_axial * (V7 - V8) + g_axial * (V9 - V8)) / (tau_m * g_leak))/ms : 1
dV9/dt = ((-g_leak * (V9 - E_L) + g_axial * (V8 - V9) + g_axial * (V10 - V9)) / (tau_m * g_leak))/ms : 1
dV10/dt = ((-(0.5 * g_leak) * (V10 - E_L) + g_axial * (V9 - V10)) / (tau_m * (0.5 * g_leak)))/ms : 1
I_ext = int((t/ms) >= t_on)*(I_amp) + int(not ((t/ms) >= t_on))*(0) : 1
G_inf = 1000 / R_inf : 1
x_step = length_um / 9 : 1
g_leak = G_inf * x_step / lambda_cable : 1
g_axial = G_inf * lambda_cable / x_step : 1
"""


def simulate(duration=200):
    defaultclock.dt = 0.02 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS)
    group.V1 = -70
    group.V2 = -70
    group.V3 = -70
    group.V4 = -70
    group.V5 = -70
    group.V6 = -70
    group.V7 = -70
    group.V8 = -70
    group.V9 = -70
    group.V10 = -70
    monitor = StateMonitor(group, ["V1","V2","V3","V4"], record=0)
    run(duration * ms)
    return monitor


if __name__ == "__main__":
    result = simulate()
    for name in ["V1","V2","V3","V4"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
