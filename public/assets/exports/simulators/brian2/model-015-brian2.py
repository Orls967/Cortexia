"""MODEL-015: Electrical Gap-Junction Ohmic Coupling Model
Equations and default parameters of the CORTEXIA browser model.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-KANDEL-2021. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-015-brian2.py
"""
from brian2 import NeuronGroup, StateMonitor, defaultclock, ms, run

PARAMETERS = {
    "g_gap": 1.5,
    "I_cell2": 0.0,
    "C_m": 200.0,
    "g_L": 10.0,
    "E_L": -65.0,
    "Delta_T": 2.0,
    "V_T": -50.0,
    "V_reset": -62.0,
    "tau_ref": 1.0,
    "I_amp": 60.0,
    "t_on": 20.0,
}

EQUATIONS = """
dV1/dt = (rate_V1)/ms : 1
dV2/dt = (rate_V2)/ms : 1
dt_ref1/dt = (0)/ms : 1
dt_ref2/dt = (0)/ms : 1
dn_spikes/dt = (0)/ms : 1
I_ext = int((t/ms) >= t_on)*(I_amp) + int(not ((t/ms) >= t_on))*(0) : 1
x_raw1 = (V1 - V_T) / Delta_T : 1
x_cap1 = int(x_raw1 > 20)*(20) + int(not (x_raw1 > 20))*(x_raw1) : 1
rate_V1 = int((t/ms) < t_ref1)*(0) + int(not ((t/ms) < t_ref1))*((-g_L * (V1 - E_L) + g_L * Delta_T * exp(x_cap1) + g_gap * (V2 - V1) + I_ext) / C_m) : 1
x_raw2 = (V2 - V_T) / Delta_T : 1
x_cap2 = int(x_raw2 > 20)*(20) + int(not (x_raw2 > 20))*(x_raw2) : 1
rate_V2 = int((t/ms) < t_ref2)*(0) + int(not ((t/ms) < t_ref2))*((-g_L * (V2 - E_L) + g_L * Delta_T * exp(x_cap2) + g_gap * (V1 - V2) + I_cell2) / C_m) : 1
"""

# Discontinuous events: name -> (condition, statements)
EVENTS = {
    "event_1": ("V1 > 0", """V1 = V_reset
        t_ref1 = (t/ms) + tau_ref
        n_spikes = n_spikes + 1"""),
    "event_2": ("V2 > 0", """V2 = V_reset
        t_ref2 = (t/ms) + tau_ref
        n_spikes = n_spikes + 1"""),
}


def simulate(duration=400):
    defaultclock.dt = 0.05 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS, events={name: condition for name, (condition, _) in EVENTS.items()})
    group.V1 = -65
    group.V2 = -65
    group.t_ref1 = 0
    group.t_ref2 = 0
    group.n_spikes = 0
    for name, (_, statements) in EVENTS.items():
        group.run_on_event(name, statements)
    monitor = StateMonitor(group, ["V1","V2","t_ref1","t_ref2"], record=0)
    run(duration * ms)
    return monitor


if __name__ == "__main__":
    result = simulate()
    for name in ["V1","V2","t_ref1","t_ref2"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
