TITLE MODEL-017: Wilson-Cowan Excitatory-Inhibitory Population Model
COMMENT
  MODEL-017: Wilson-Cowan Excitatory-Inhibitory Population Model
  Equations and default parameters of the CORTEXIA browser model.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-WILSON-COWAN-1972. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel017, and use a fixed step of 0.1 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel017
    RANGE rE, rI, w_EE_WC, w_EI_WC, w_IE_WC, w_II, P_ext_WC, Q_ext, tau_E, tau_I, a_E, theta_E, a_I, theta_I, r_E, r_I, S_E, S_I
}

UNITSOFF

PARAMETER {
    w_EE_WC = 16
    w_EI_WC = 12
    w_IE_WC = 15
    w_II = 3
    P_ext_WC = 1.25
    Q_ext = 0
    tau_E = 10
    tau_I = 20
    a_E = 1.3
    theta_E = 4
    a_I = 2
    theta_I = 3.7
    r_E = 1
    r_I = 1
}

STATE {
    rE
    rI
}

ASSIGNED {
    dt
    S_E
    S_I
}

INITIAL {
    rE = 0.1
    rI = 0.05
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    rE' = (-rE + (1 - r_E * rE) * S_E) / tau_E
    rI' = (-rI + (1 - r_I * rI) * S_I) / tau_I
}

PROCEDURE rates() {
    S_E = 1 / (1 + exp(-a_E * (w_EE_WC * rE - w_EI_WC * rI + P_ext_WC - theta_E))) - 1 / (1 + exp(a_E * theta_E))
    S_I = 1 / (1 + exp(-a_I * (w_IE_WC * rE - w_II * rI + Q_ext - theta_I))) - 1 / (1 + exp(a_I * theta_I))
}

UNITSON
