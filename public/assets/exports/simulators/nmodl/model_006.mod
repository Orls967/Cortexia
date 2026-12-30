TITLE MODEL-006: Conductance-Based Leaky Integrate-and-Fire (COBA-LIF)
COMMENT
  MODEL-006: Conductance-Based Leaky Integrate-and-Fire (COBA-LIF)
  Equations and default parameters of the CORTEXIA browser model. The random spike trains of the app are replaced by their mean input, so the result is deterministic.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-DESTEXHE-1994, REF-GERSTNER-2014. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel006, and use a fixed step of 0.1 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel006
    RANGE V, gE, gI, t_ref_end, n_spikes, C_m_COBA, g_L_COBA, E_L, V_th, V_reset, tau_ref, E_E, E_I, tau_E, tau_I, w_E, w_I, rate_E, rate_I, rate_V
}

UNITSOFF

PARAMETER {
    C_m_COBA = 200
    g_L_COBA = 10
    E_L = -70
    V_th = -50
    V_reset = -65
    tau_ref = 2
    E_E = 0
    E_I = -75
    tau_E = 5
    tau_I = 10
    w_E = 0.6
    w_I = 2
    rate_E = 3000
    rate_I = 600
}

STATE {
    V
    gE
    gI
    t_ref_end
    n_spikes
}

ASSIGNED {
    dt
    rate_V
}

INITIAL {
    V = -70
    gE = 0
    gI = 0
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
    gE' = -gE / tau_E + w_E * rate_E * 0.001
    gI' = -gI / tau_I + w_I * rate_I * 0.001
    t_ref_end' = 0
    n_spikes' = 0
}

BEFORE STEP {
    rates()
    if (V > V_th) {
        V = V_reset
        t_ref_end = t + tau_ref
        n_spikes = n_spikes + 1
    }
}

PROCEDURE rates() {
    if (t < t_ref_end) {
        rate_V = 0
    } else {
        rate_V = (-g_L_COBA * (V - E_L) - gE * (V - E_E) - gI * (V - E_I)) / C_m_COBA
    }
}

UNITSON
