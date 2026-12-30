TITLE MODEL-027: Kuramoto Coupled Phase Oscillator Network
COMMENT
  MODEL-027: Kuramoto Coupled Phase Oscillator Network
  Equations and default parameters of the CORTEXIA browser model. Eight oscillators coupled all-to-all; natural frequencies are Lorentzian quantiles around f0.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-KURAMOTO-1984, REF-BREAKSPEAR-2017. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel027, and use a fixed step of 0.5 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel027
    RANGE th1, th2, th3, th4, th5, th6, th7, th8, K_Kuramoto, f0_Kuramoto, gamma_Kuramoto, sum_c, sum_s, R_order
}

UNITSOFF

PARAMETER {
    K_Kuramoto = 4
    f0_Kuramoto = 10
    gamma_Kuramoto = 1
}

STATE {
    th1
    th2
    th3
    th4
    th5
    th6
    th7
    th8
}

ASSIGNED {
    dt
    sum_c
    sum_s
    R_order
}

INITIAL {
    th1 = 0.3
    th2 = 2.1
    th3 = 4.4
    th4 = 5.9
    th5 = 1.2
    th6 = 3.3
    th7 = 0.8
    th8 = 2.7
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    th1' = 0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * -5.027339492 + K_Kuramoto / 8 * (sum_s * cos(th1) - sum_c * sin(th1)))
    th2' = 0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * -1.496605763 + K_Kuramoto / 8 * (sum_s * cos(th2) - sum_c * sin(th2)))
    th3' = 0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * -0.6681786379 + K_Kuramoto / 8 * (sum_s * cos(th3) - sum_c * sin(th3)))
    th4' = 0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * -0.1989123674 + K_Kuramoto / 8 * (sum_s * cos(th4) - sum_c * sin(th4)))
    th5' = 0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * 0.1989123674 + K_Kuramoto / 8 * (sum_s * cos(th5) - sum_c * sin(th5)))
    th6' = 0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * 0.6681786379 + K_Kuramoto / 8 * (sum_s * cos(th6) - sum_c * sin(th6)))
    th7' = 0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * 1.496605763 + K_Kuramoto / 8 * (sum_s * cos(th7) - sum_c * sin(th7)))
    th8' = 0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * 5.027339492 + K_Kuramoto / 8 * (sum_s * cos(th8) - sum_c * sin(th8)))
}

PROCEDURE rates() {
    sum_c = cos(th1) + cos(th2) + cos(th3) + cos(th4) + cos(th5) + cos(th6) + cos(th7) + cos(th8)
    sum_s = sin(th1) + sin(th2) + sin(th3) + sin(th4) + sin(th5) + sin(th6) + sin(th7) + sin(th8)
    R_order = sqrt(sum_c^2 + sum_s^2) / 8
}

UNITSON
