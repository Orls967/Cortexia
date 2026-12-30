TITLE MODEL-011: Single-Exponential Current-Based Synapse
COMMENT
  MODEL-011: Single-Exponential Current-Based Synapse
  Equations and default parameters of the CORTEXIA browser model.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-DAYAN-2001. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel011, and use a fixed step of 0.1 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel011
    RANGE s_syn, V, t_next, n_left, tau_syn_cuba, w_syn_cuba, C_post, gL_post, EL_post, t_interval
}

UNITSOFF

PARAMETER {
    tau_syn_cuba = 5
    w_syn_cuba = 50
    C_post = 200
    gL_post = 10
    EL_post = -70
    t_interval = 20
}

STATE {
    s_syn
    V
    t_next
    n_left
}

ASSIGNED {
    dt
}

INITIAL {
    s_syn = 0
    V = -70
    t_next = 11.5
    n_left = 1
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    s_syn' = -s_syn / tau_syn_cuba
    V' = (-gL_post * (V - EL_post) + w_syn_cuba * s_syn) / C_post
    t_next' = 0
    n_left' = 0
}

BEFORE STEP {
    rates()
    if (t >= t_next && n_left > 0) {
        s_syn = s_syn + 1
        t_next = t_next + t_interval
        n_left = n_left - 1
    }
}

PROCEDURE rates() {
    : no auxiliary quantities
}

UNITSON
