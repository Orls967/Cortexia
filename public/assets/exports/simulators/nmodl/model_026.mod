TITLE MODEL-026: Dopamine Reward-Prediction-Error (TD-RL) Three-Factor Model
COMMENT
  MODEL-026: Dopamine Reward-Prediction-Error (TD-RL) Three-Factor Model
  Equations and default parameters of the CORTEXIA browser model. Two within-trial states (cue, delay) before the reward, one trial every 1000 ms. Traces are cleared at the cue.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-SCHULTZ-1997, REF-SUTTON-BARTO-2018. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel026, and use a fixed step of 1 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel026
    RANGE w0, w1, e0, t_a, t_b, alpha_TDRL, gamma_TDRL, tau_e_TDRL, bin_ms, reward, trial_ms, delta_1, delta_2
}

UNITSOFF

PARAMETER {
    alpha_TDRL = 0.15
    gamma_TDRL = 0.95
    tau_e_TDRL = 1000
    bin_ms = 100
    reward = 1
    trial_ms = 1000
}

STATE {
    w0
    w1
    e0
    t_a
    t_b
}

ASSIGNED {
    dt
    delta_1
    delta_2
}

INITIAL {
    w0 = 0
    w1 = 0
    e0 = 0
    t_a = 500
    t_b = 600
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    w0' = 0
    w1' = 0
    e0' = -e0 / tau_e_TDRL
    t_a' = 0
    t_b' = 0
}

BEFORE STEP {
    rates()
    if (t >= t_a) {
        w0 = w0 + alpha_TDRL * delta_1
        e0 = 1
        t_a = t_a + trial_ms
    }
    rates()
    if (t >= t_b) {
        w0 = w0 + alpha_TDRL * delta_2 * e0
        w1 = w1 + alpha_TDRL * delta_2
        t_b = t_b + trial_ms
    }
}

PROCEDURE rates() {
    delta_1 = gamma_TDRL * w1 - w0
    delta_2 = reward - w1
}

UNITSON
