TITLE MODEL-028: Connectome Graph Diffusion & Structural-to-Functional Model
COMMENT
  MODEL-028: Connectome Graph Diffusion & Structural-to-Functional Model
  Equations and default parameters of the CORTEXIA browser model. Ring lattice of 10 regions (4 neighbours each) without noise: decay of a pulse given to region 1.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-SANZ-LEON-2013, REF-RUBINOV-2010, REF-BREAKSPEAR-2017. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel028, and use a fixed step of 0.5 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel028
    RANGE x1, x2, x3, x4, x5, x6, x7, x8, x9, x10, G_Connectome, tau_x
}

UNITSOFF

PARAMETER {
    G_Connectome = 0.65
    tau_x = 20
}

STATE {
    x1
    x2
    x3
    x4
    x5
    x6
    x7
    x8
    x9
    x10
}

ASSIGNED {
    dt
}

INITIAL {
    x1 = 1
    x2 = 0
    x3 = 0
    x4 = 0
    x5 = 0
    x6 = 0
    x7 = 0
    x8 = 0
    x9 = 0
    x10 = 0
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    x1' = (-x1 + G_Connectome * 0.25 * (x2 + x3 + x9 + x10)) / tau_x
    x2' = (-x2 + G_Connectome * 0.25 * (x3 + x4 + x10 + x1)) / tau_x
    x3' = (-x3 + G_Connectome * 0.25 * (x4 + x5 + x1 + x2)) / tau_x
    x4' = (-x4 + G_Connectome * 0.25 * (x5 + x6 + x2 + x3)) / tau_x
    x5' = (-x5 + G_Connectome * 0.25 * (x6 + x7 + x3 + x4)) / tau_x
    x6' = (-x6 + G_Connectome * 0.25 * (x7 + x8 + x4 + x5)) / tau_x
    x7' = (-x7 + G_Connectome * 0.25 * (x8 + x9 + x5 + x6)) / tau_x
    x8' = (-x8 + G_Connectome * 0.25 * (x9 + x10 + x6 + x7)) / tau_x
    x9' = (-x9 + G_Connectome * 0.25 * (x10 + x1 + x7 + x8)) / tau_x
    x10' = (-x10 + G_Connectome * 0.25 * (x1 + x2 + x8 + x9)) / tau_x
}

PROCEDURE rates() {
    : no auxiliary quantities
}

UNITSON
