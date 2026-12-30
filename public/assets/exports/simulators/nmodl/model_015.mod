TITLE MODEL-015: Electrical Gap-Junction Ohmic Coupling Model
COMMENT
  MODEL-015: Electrical Gap-Junction Ohmic Coupling Model
  Equations and default parameters of the CORTEXIA browser model.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-KANDEL-2021. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel015, and use a fixed step of 0.05 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel015
    RANGE V1, V2, t_ref1, t_ref2, n_spikes, g_gap, I_cell2, C_m, g_L, E_L, Delta_T, V_T, V_reset, tau_ref, I_amp, t_on, I_ext, x_raw1, x_cap1, rate_V1, x_raw2, x_cap2, rate_V2
}

UNITSOFF

PARAMETER {
    g_gap = 1.5
    I_cell2 = 0
    C_m = 200
    g_L = 10
    E_L = -65
    Delta_T = 2
    V_T = -50
    V_reset = -62
    tau_ref = 1
    I_amp = 60
    t_on = 20
}

STATE {
    V1
    V2
    t_ref1
    t_ref2
    n_spikes
}

ASSIGNED {
    dt
    I_ext
    x_raw1
    x_cap1
    rate_V1
    x_raw2
    x_cap2
    rate_V2
}

INITIAL {
    V1 = -65
    V2 = -65
    t_ref1 = 0
    t_ref2 = 0
    n_spikes = 0
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    V1' = rate_V1
    V2' = rate_V2
    t_ref1' = 0
    t_ref2' = 0
    n_spikes' = 0
}

BEFORE STEP {
    rates()
    if (V1 > 0) {
        V1 = V_reset
        t_ref1 = t + tau_ref
        n_spikes = n_spikes + 1
    }
    rates()
    if (V2 > 0) {
        V2 = V_reset
        t_ref2 = t + tau_ref
        n_spikes = n_spikes + 1
    }
}

PROCEDURE rates() {
    if (t >= t_on) {
        I_ext = I_amp
    } else {
        I_ext = 0
    }
    x_raw1 = (V1 - V_T) / Delta_T
    if (x_raw1 > 20) {
        x_cap1 = 20
    } else {
        x_cap1 = x_raw1
    }
    if (t < t_ref1) {
        rate_V1 = 0
    } else {
        rate_V1 = (-g_L * (V1 - E_L) + g_L * Delta_T * exp(x_cap1) + g_gap * (V2 - V1) + I_ext) / C_m
    }
    x_raw2 = (V2 - V_T) / Delta_T
    if (x_raw2 > 20) {
        x_cap2 = 20
    } else {
        x_cap2 = x_raw2
    }
    if (t < t_ref2) {
        rate_V2 = 0
    } else {
        rate_V2 = (-g_L * (V2 - E_L) + g_L * Delta_T * exp(x_cap2) + g_gap * (V1 - V2) + I_cell2) / C_m
    }
}

UNITSON
