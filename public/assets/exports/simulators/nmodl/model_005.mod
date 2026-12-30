TITLE MODEL-005: Current-Based Leaky Integrate-and-Fire (CUBA-LIF)
COMMENT
  MODEL-005: Current-Based Leaky Integrate-and-Fire (CUBA-LIF)
  Equations and default parameters of the CORTEXIA browser model.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-ABBOTT-1999, REF-DAYAN-2001. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel005, and use a fixed step of 0.1 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel005
    RANGE V, t_ref_end, n_spikes, tau_m_LIF, R_m_LIF, V_th_LIF, V_reset_LIF, tau_ref_LIF, E_L_LIF, I_amp, t_on, I_ext, rate_V
}

UNITSOFF

PARAMETER {
    tau_m_LIF = 20
    R_m_LIF = 100
    V_th_LIF = -50
    V_reset_LIF = -65
    tau_ref_LIF = 2
    E_L_LIF = -70
    I_amp = 300
    t_on = 20
}

STATE {
    V
    t_ref_end
    n_spikes
}

ASSIGNED {
    dt
    I_ext
    rate_V
}

INITIAL {
    V = -70
    t_ref_end = 0
    n_spikes = 0
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    V' = rate_V
    t_ref_end' = 0
    n_spikes' = 0
}

BEFORE STEP {
    rates()
    if (V > V_th_LIF) {
        V = V_reset_LIF
        t_ref_end = t + tau_ref_LIF
        n_spikes = n_spikes + 1
    }
}

PROCEDURE rates() {
    if (t >= t_on) {
        I_ext = I_amp
    } else {
        I_ext = 0
    }
    if (t < t_ref_end) {
        rate_V = 0
    } else {
        rate_V = (E_L_LIF - V + R_m_LIF * I_ext * 0.001) / tau_m_LIF
    }
}

UNITSON
