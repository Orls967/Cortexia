TITLE MODEL-016: Tsodyks-Markram Short-Term Synaptic Plasticity (STP)
COMMENT
  MODEL-016: Tsodyks-Markram Short-Term Synaptic Plasticity (STP)
  Equations and default parameters of the CORTEXIA browser model.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-TSODYKS-1997. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel016, and use a fixed step of 0.1 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel016
    RANGE u, x, g_syn, t_next, n_left, U0_STP, tau_rec_STP, tau_facil_STP, g_max, tau_syn, t_interval
}

UNITSOFF

PARAMETER {
    U0_STP = 0.5
    tau_rec_STP = 800
    tau_facil_STP = 20
    g_max = 5
    tau_syn = 3
    t_interval = 50
}

STATE {
    u
    x
    g_syn
    t_next
    n_left
}

ASSIGNED {
    dt
}

INITIAL {
    u = 0.5
    x = 1
    g_syn = 0
    t_next = 50
    n_left = 10
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    u' = (U0_STP - u) / tau_facil_STP
    x' = (1 - x) / tau_rec_STP
    g_syn' = -g_syn / tau_syn
    t_next' = 0
    n_left' = 0
}

BEFORE STEP {
    rates()
    if (t >= t_next && n_left > 0) {
        g_syn = g_syn + g_max * (u + U0_STP * (1 - u)) * x
        x = x - (u + U0_STP * (1 - u)) * x
        u = u + U0_STP * (1 - u)
        t_next = t_next + t_interval
        n_left = n_left - 1
    }
}

PROCEDURE rates() {
    : no auxiliary quantities
}

UNITSON
