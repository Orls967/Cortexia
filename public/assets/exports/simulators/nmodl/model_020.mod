TITLE MODEL-020: Feedforward Spiking Cascade / Synfire Network
COMMENT
  MODEL-020: Feedforward Spiking Cascade / Synfire Network
  Equations and default parameters of the CORTEXIA browser model. Reduced chain: one representative neuron per layer (4 layers) that receives the mean synchronous volley of the previous layer.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-DAYAN-2001, REF-GERSTNER-2014. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel020, and use a fixed step of 0.1 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel020
    RANGE V1, t_ref1, t_arr1, t_fire1, V2, t_ref2, t_arr2, t_fire2, V3, t_ref3, t_arr3, t_fire3, V4, t_ref4, t_arr4, t_fire4, p_ff_SNN, J_ff_SNN, M_layer, bg_mean, delay_ff, E_L, V_th, V_reset, tau_m, tau_ref, volley, rate_V1, rate_V2, rate_V3, rate_V4
}

UNITSOFF

PARAMETER {
    p_ff_SNN = 0.25
    J_ff_SNN = 0.4
    M_layer = 150
    bg_mean = 8
    delay_ff = 1.5
    E_L = -70
    V_th = -55
    V_reset = -70
    tau_m = 20
    tau_ref = 2
}

STATE {
    V1
    t_ref1
    t_arr1
    t_fire1
    V2
    t_ref2
    t_arr2
    t_fire2
    V3
    t_ref3
    t_arr3
    t_fire3
    V4
    t_ref4
    t_arr4
    t_fire4
}

ASSIGNED {
    dt
    volley
    rate_V1
    rate_V2
    rate_V3
    rate_V4
}

INITIAL {
    V1 = -62
    t_ref1 = 0
    t_arr1 = 50
    t_fire1 = -1
    V2 = -62
    t_ref2 = 0
    t_arr2 = 1000000
    t_fire2 = -1
    V3 = -62
    t_ref3 = 0
    t_arr3 = 1000000
    t_fire3 = -1
    V4 = -62
    t_ref4 = 0
    t_arr4 = 1000000
    t_fire4 = -1
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    V1' = rate_V1
    t_ref1' = 0
    t_arr1' = 0
    t_fire1' = 0
    V2' = rate_V2
    t_ref2' = 0
    t_arr2' = 0
    t_fire2' = 0
    V3' = rate_V3
    t_ref3' = 0
    t_arr3' = 0
    t_fire3' = 0
    V4' = rate_V4
    t_ref4' = 0
    t_arr4' = 0
    t_fire4' = 0
}

BEFORE STEP {
    rates()
    if (t >= t_arr1) {
        V1 = V1 + volley
        t_arr1 = 1000000
    }
    rates()
    if (V1 > V_th) {
        V1 = V_reset
        t_ref1 = t + tau_ref
        t_fire1 = t
        t_arr2 = t + delay_ff
    }
    rates()
    if (t >= t_arr2) {
        V2 = V2 + volley
        t_arr2 = 1000000
    }
    rates()
    if (V2 > V_th) {
        V2 = V_reset
        t_ref2 = t + tau_ref
        t_fire2 = t
        t_arr3 = t + delay_ff
    }
    rates()
    if (t >= t_arr3) {
        V3 = V3 + volley
        t_arr3 = 1000000
    }
    rates()
    if (V3 > V_th) {
        V3 = V_reset
        t_ref3 = t + tau_ref
        t_fire3 = t
        t_arr4 = t + delay_ff
    }
    rates()
    if (t >= t_arr4) {
        V4 = V4 + volley
        t_arr4 = 1000000
    }
    rates()
    if (V4 > V_th) {
        V4 = V_reset
        t_ref4 = t + tau_ref
        t_fire4 = t
    }
}

PROCEDURE rates() {
    volley = p_ff_SNN * M_layer * J_ff_SNN
    if (t < t_ref1) {
        rate_V1 = 0
    } else {
        rate_V1 = (E_L + bg_mean - V1) / tau_m
    }
    if (t < t_ref2) {
        rate_V2 = 0
    } else {
        rate_V2 = (E_L + bg_mean - V2) / tau_m
    }
    if (t < t_ref3) {
        rate_V3 = 0
    } else {
        rate_V3 = (E_L + bg_mean - V3) / tau_m
    }
    if (t < t_ref4) {
        rate_V4 = 0
    } else {
        rate_V4 = (E_L + bg_mean - V4) / tau_m
    }
}

UNITSON
