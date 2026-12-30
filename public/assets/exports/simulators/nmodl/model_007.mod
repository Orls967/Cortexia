TITLE MODEL-007: Quadratic Integrate-and-Fire (QIF / Theta-Neuron)
COMMENT
  MODEL-007: Quadratic Integrate-and-Fire (QIF / Theta-Neuron)
  Equations and default parameters of the CORTEXIA browser model.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-GERSTNER-2014. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel007, and use a fixed step of 0.05 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel007
    RANGE V, n_spikes, a0_QIF, V_c_QIF, V_rest_QIF, tau_m_QIF, R_m_QIF, V_peak_QIF, V_reset_QIF, I_amp, t_on, I_ext
}

UNITSOFF

PARAMETER {
    a0_QIF = 0.08
    V_c_QIF = -55
    V_rest_QIF = -65
    tau_m_QIF = 20
    R_m_QIF = 100
    V_peak_QIF = 30
    V_reset_QIF = -65
    I_amp = 40
    t_on = 20
}

STATE {
    V
    n_spikes
}

ASSIGNED {
    dt
    I_ext
}

INITIAL {
    V = -65
    n_spikes = 0
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    V' = (a0_QIF * (V - V_rest_QIF) * (V - V_c_QIF) + R_m_QIF * I_ext * 0.001) / tau_m_QIF
    n_spikes' = 0
}

BEFORE STEP {
    rates()
    if (V > V_peak_QIF) {
        V = V_reset_QIF
        n_spikes = n_spikes + 1
    }
}

PROCEDURE rates() {
    if (t >= t_on) {
        I_ext = I_amp
    } else {
        I_ext = 0
    }
}

UNITSON
