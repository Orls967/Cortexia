TITLE MODEL-010: Passive Cable & Multi-Compartment Rall Dendritic Model
COMMENT
  MODEL-010: Passive Cable & Multi-Compartment Rall Dendritic Model
  Equations and default parameters of the CORTEXIA browser model. Unbranched cable with 10 compartments; current enters at V1.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-RALL-1962, REF-DAYAN-2001. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel010, and use a fixed step of 0.02 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel010
    RANGE V1, V2, V3, V4, V5, V6, V7, V8, V9, V10, lambda_cable, length_um, tau_m, R_inf, E_L, I_amp, t_on, I_ext, G_inf, x_step, g_leak, g_axial
}

UNITSOFF

PARAMETER {
    lambda_cable = 250
    length_um = 500
    tau_m = 20
    R_inf = 100
    E_L = -70
    I_amp = 100
    t_on = 5
}

STATE {
    V1
    V2
    V3
    V4
    V5
    V6
    V7
    V8
    V9
    V10
}

ASSIGNED {
    dt
    I_ext
    G_inf
    x_step
    g_leak
    g_axial
}

INITIAL {
    V1 = -70
    V2 = -70
    V3 = -70
    V4 = -70
    V5 = -70
    V6 = -70
    V7 = -70
    V8 = -70
    V9 = -70
    V10 = -70
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    V1' = (-(0.5 * g_leak) * (V1 - E_L) + g_axial * (V2 - V1) + I_ext) / (tau_m * (0.5 * g_leak))
    V2' = (-g_leak * (V2 - E_L) + g_axial * (V1 - V2) + g_axial * (V3 - V2)) / (tau_m * g_leak)
    V3' = (-g_leak * (V3 - E_L) + g_axial * (V2 - V3) + g_axial * (V4 - V3)) / (tau_m * g_leak)
    V4' = (-g_leak * (V4 - E_L) + g_axial * (V3 - V4) + g_axial * (V5 - V4)) / (tau_m * g_leak)
    V5' = (-g_leak * (V5 - E_L) + g_axial * (V4 - V5) + g_axial * (V6 - V5)) / (tau_m * g_leak)
    V6' = (-g_leak * (V6 - E_L) + g_axial * (V5 - V6) + g_axial * (V7 - V6)) / (tau_m * g_leak)
    V7' = (-g_leak * (V7 - E_L) + g_axial * (V6 - V7) + g_axial * (V8 - V7)) / (tau_m * g_leak)
    V8' = (-g_leak * (V8 - E_L) + g_axial * (V7 - V8) + g_axial * (V9 - V8)) / (tau_m * g_leak)
    V9' = (-g_leak * (V9 - E_L) + g_axial * (V8 - V9) + g_axial * (V10 - V9)) / (tau_m * g_leak)
    V10' = (-(0.5 * g_leak) * (V10 - E_L) + g_axial * (V9 - V10)) / (tau_m * (0.5 * g_leak))
}

PROCEDURE rates() {
    if (t >= t_on) {
        I_ext = I_amp
    } else {
        I_ext = 0
    }
    G_inf = 1000 / R_inf
    x_step = length_um / 9
    g_leak = G_inf * x_step / lambda_cable
    g_axial = G_inf * lambda_cable / x_step
}

UNITSON
