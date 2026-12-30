"""MODEL-026: Dopamine Reward-Prediction-Error (TD-RL) Three-Factor Model
Equations and default parameters of the CORTEXIA browser model. Two within-trial states (cue, delay) before the reward, one trial every 1000 ms. Traces are cleared at the cue.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-SCHULTZ-1997, REF-SUTTON-BARTO-2018. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-026-brian2.py
"""
from brian2 import NeuronGroup, StateMonitor, defaultclock, ms, run

PARAMETERS = {
    "alpha_TDRL": 0.15,
    "gamma_TDRL": 0.95,
    "tau_e_TDRL": 1000.0,
    "bin_ms": 100.0,
    "reward": 1.0,
    "trial_ms": 1000.0,
}

EQUATIONS = """
dw0/dt = (0)/ms : 1
dw1/dt = (0)/ms : 1
de0/dt = (-e0 / tau_e_TDRL)/ms : 1
dt_a/dt = (0)/ms : 1
dt_b/dt = (0)/ms : 1
delta_1 = gamma_TDRL * w1 - w0 : 1
delta_2 = reward - w1 : 1
"""

# Discontinuous events: name -> (condition, statements)
EVENTS = {
    "event_1": ("(t/ms) >= t_a", """w0 = w0 + alpha_TDRL * delta_1
        e0 = 1
        t_a = t_a + trial_ms"""),
    "event_2": ("(t/ms) >= t_b", """w0 = w0 + alpha_TDRL * delta_2 * e0
        w1 = w1 + alpha_TDRL * delta_2
        t_b = t_b + trial_ms"""),
}


def simulate(duration=100000):
    defaultclock.dt = 1 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS, events={name: condition for name, (condition, _) in EVENTS.items()})
    group.w0 = 0
    group.w1 = 0
    group.e0 = 0
    group.t_a = 500
    group.t_b = 600
    for name, (_, statements) in EVENTS.items():
        group.run_on_event(name, statements)
    monitor = StateMonitor(group, ["w0","w1","e0","t_a"], record=0)
    run(duration * ms)
    return monitor


if __name__ == "__main__":
    result = simulate()
    for name in ["w0","w1","e0","t_a"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
