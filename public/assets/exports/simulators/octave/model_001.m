% CORTEXIA v1.0.0 — MATLAB / GNU Octave Export
% Model: MODEL-001 — Hodgkin-Huxley Conductance-Based Membrane Model
% Family: FAM-01 (Biophysical Conductance Membrane) | Scale: L3
% Default Solver: SOLVER-RK4 (dt = 0.01 ms)
% References: REF-HH-1952, REF-DAYAN-2001
% Disclaimer: Educational computational neuroscience model; non-clinical.

function [t, Y] = model_001(T_ms)
  if nargin < 1
    T_ms = 120.0;
  end
  y0 = [-65.0; 0.05293; 0.59612; 0.31768];
  opts = odeset('RelTol', 1e-6, 'AbsTol', 1e-8);
  [t, Y] = ode45(@hh_rhs, [0, T_ms], y0, opts);

  function dydt = hh_rhs(tt, y)
    V = y(1); m = y(2); h = y(3); n = y(4);
    I_ext = 10.0 * (tt >= 15.0 && tt <= 95.0);
    am = 0.1 * (V + 40.0) / (1.0 - exp(-(V + 40.0) / 10.0) + 1e-9);
    bm = 4.0 * exp(-(V + 65.0) / 18.0);
    ah = 0.07 * exp(-(V + 65.0) / 20.0);
    bh = 1.0 / (1.0 + exp(-(V + 35.0) / 10.0));
    an = 0.01 * (V + 55.0) / (1.0 - exp(-(V + 55.0) / 10.0) + 1e-9);
    bn = 0.125 * exp(-(V + 65.0) / 80.0);
    dV = I_ext - 120.0 * m^3 * h * (V - 50.0) - 36.0 * n^4 * (V + 77.0) - 0.3 * (V + 54.387);
    dm = am * (1.0 - m) - bm * m;
    dh = ah * (1.0 - h) - bh * h;
    dn = an * (1.0 - n) - bn * n;
    dydt = [dV; dm; dh; dn];
  end
end
