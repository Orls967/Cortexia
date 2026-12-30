% CORTEXIA v1.0.0 — MATLAB / GNU Octave Export
% Model: MODEL-006 — Conductance-Based Leaky Integrate-and-Fire (COBA-LIF)
% Family: FAM-04 (Integrate-and-Fire (LIF)) | Scale: L3
% Default Solver: SOLVER-HYBRID-SPIKE (dt = 0.1 ms)
% References: REF-DESTEXHE-1994, REF-GERSTNER-2014
% Disclaimer: Educational computational neuroscience model; non-clinical.

function [t, Y] = model_006(T_ms)
  if nargin < 1
    T_ms = 120.0;
  end
  % Canonical reduced 2-variable biophysical state-space system (MODEL-006)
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
