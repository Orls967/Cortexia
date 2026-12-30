TITLE MODEL-008: Adaptive Exponential Integrate-and-Fire (AdEx)
COMMENT
  MODEL-008: Adaptive Exponential Integrate-and-Fire (AdEx)
  Equations and default parameters of the CORTEXIA browser model.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-BRETTE-GERSTNER-2005, REF-GERSTNER-2014. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel008, and use a fixed step of 0.01 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel008
    RANGE V, w, n_spikes, Delta_T_AdEx, V_T_AdEx, a_AdEx, b_AdEx, tau_w_AdEx, C_m, g_L, E_L, V_reset, V_peak, I_amp, t_on, I_ext, x_raw, x_cap, V_cap
}

UNITSOFF

PARAMETER {
    Delta_T_AdEx = 2
    V_T_AdEx = -50.4
    a_AdEx = 4
    b_AdEx = 80.5
    tau_w_AdEx = 144
    C_m = 281
    g_L = 30
    E_L = -70.6
    V_reset = -70.6
    V_peak = 0
    I_amp = 1000
    t_on = 20
}

STATE {
    V
    w
    n_spikes
}

ASSIGNED {
    dt
    I_ext
    x_raw
    x_cap
    V_cap
}

INITIAL {
    V = -70.6
    w = 0
    n_spikes = 0
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    V' = (-g_L * (V - E_L) + g_L * Delta_T_AdEx * exp(x_cap) - w + I_ext) / C_m
    w' = (a_AdEx * (V_cap - E_L) - w) / tau_w_AdEx
    n_spikes' = 0
}

BEFORE STEP {
    rates()
    if (V > V_peak) {
        V = V_reset
        w = w + b_AdEx
        n_spikes = n_spikes + 1
    }
}

PROCEDURE rates() {
    if (t >= t_on) {
        I_ext = I_amp
    } else {
        I_ext = 0
    }
    x_raw = (V - V_T_AdEx) / Delta_T_AdEx
    if (x_raw > 20) {
        x_cap = 20
    } else {
        x_cap = x_raw
    }
    if (V > V_peak) {
        V_cap = V_peak
    } else {
        V_cap = V
    }
}

UNITSON
