% CORTEXIA v1.0.0 — MATLAB / GNU Octave Export
% Model: MODEL-004 — FitzHugh-Nagumo Phase-Plane Excitable Model
% Family: FAM-03 (Phase-Plane Reduced Excitable) | Scale: L3
% Default Solver: SOLVER-RK4 (dt = 0.05 ms)
% References: REF-FITZHUGH-1961, REF-NAGUMO-1962
% Disclaimer: Educational computational neuroscience model; non-clinical.

function [t, Y] = model_004(T_ms)
  if nargin < 1
    T_ms = 120.0;
  end
  % Canonical reduced 2-variable biophysical state-space system (MODEL-004)
  y0 = [-1.2; -0.62];
  [t, Y] = ode45(@model_rhs, [0, T_ms], y0);

  function dydt = model_rhs(tt, y)
    v = y(1); w = y(2);
    I_ext = 0.55 * (tt >= 15.0 && tt <= T_ms - 15.0);
    dv = v - (v^3) / 3.0 - w + I_ext;
    dw = (v + 0.7 - 0.8 * w) / 12.5;
    dydt = [dv; dw];
  end
end
