% CORTEXIA v1.0.0 — MATLAB / GNU Octave Export
% Model: MODEL-028 — Connectome Graph Diffusion & Structural-to-Functional Model
% Family: FAM-16 (Coupled Neural Oscillators & Graphs) | Scale: L8
% Default Solver: SOLVER-RK4 (dt = 0.5 ms)
% References: REF-SANZ-LEON-2013, REF-RUBINOV-2010, REF-BREAKSPEAR-2017
% Disclaimer: Educational computational neuroscience model; non-clinical.

function [t, Y] = model_028(T_ms)
  if nargin < 1
    T_ms = 120.0;
  end
  N = 68;
  rng(42);
  omega = 2 * pi * (10.0 + 0.8 * randn(N, 1));
  y0 = 2 * pi * rand(N, 1);
  K = 2.4;
  [t, Y] = ode45(@kuramoto_rhs, [0, T_ms / 1000.0], y0);

  function dtheta = kuramoto_rhs(~, th)
    mean_exp = mean(exp(1i * th));
    R = abs(mean_exp);
    psi = angle(mean_exp);
    dtheta = omega + K * R * sin(psi - th);
  end
end
