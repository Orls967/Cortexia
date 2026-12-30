TITLE MODEL-019: Wong-Wang Two-Population Decision Attractor Model
COMMENT
  MODEL-019: Wong-Wang Two-Population Decision Attractor Model
  Equations and default parameters of the CORTEXIA browser model. Without the synaptic noise of the app, so the stronger input always wins.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-GERSTNER-2014. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel019, and use a fixed step of 0.5 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel019
    RANGE S1, S2, J_self_WW, J_cross_WW, coherence, mu0, stim_on, stim_dur, I0, tau_S, gamma_WW, gate, x_in1, x_in2, u1, r1, u2, r2
}

UNITSOFF

PARAMETER {
    J_self_WW = 0.2609
    J_cross_WW = 0.0497
    coherence = 6.4
    mu0 = 30
    stim_on = 500
    stim_dur = 2000
    I0 = 0.3255
    tau_S = 100
    gamma_WW = 0.641
}

STATE {
    S1
    S2
}

ASSIGNED {
    dt
    gate
    x_in1
    x_in2
    u1
    r1
    u2
    r2
}

INITIAL {
    S1 = 0.1
    S2 = 0.1
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    S1' = -S1 / tau_S + (1 - S1) * gamma_WW * r1 * 0.001
    S2' = -S2 / tau_S + (1 - S2) * gamma_WW * r2 * 0.001
}

PROCEDURE rates() {
    if (t >= stim_on && t < stim_on + stim_dur) {
        gate = 1
    } else {
        gate = 0
    }
    x_in1 = J_self_WW * S1 - J_cross_WW * S2 + I0 + gate * 0.00052 * mu0 * (1 + coherence / 100)
    x_in2 = J_self_WW * S2 - J_cross_WW * S1 + I0 + gate * 0.00052 * mu0 * (1 - coherence / 100)
    u1 = 270 * x_in1 - 108
    if (fabs(u1) < 0.000001) {
        r1 = 1 / 0.154
    } else {
        r1 = u1 / (1 - exp(-0.154 * u1))
    }
    u2 = 270 * x_in2 - 108
    if (fabs(u2) < 0.000001) {
        r2 = 1 / 0.154
    } else {
        r2 = u2 / (1 - exp(-0.154 * u2))
    }
}

UNITSON
