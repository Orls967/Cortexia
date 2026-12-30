% CORTEXIA v1.0.0 — MATLAB / GNU Octave Export
% Model: MODEL-021 — Brunel Sparse Balanced Recurrent E/I Spiking Network
% Family: FAM-12 (Spiking Neural Networks (SNN)) | Scale: L5
% Default Solver: SOLVER-HYBRID-SPIKE (dt = 0.1 ms)
% References: REF-BRUNEL-2000, REF-VANVREESWIJK-1996
% Disclaimer: Educational computational neuroscience model; non-clinical.

function [t, Y] = model_021(T_ms)
  if nargin < 1
    T_ms = 120.0;
  end
  y0 = [0.12; 0.08];
  [t, Y] = ode45(@ei_rhs, [0, T_ms], y0);

  function dydt = ei_rhs(~, y)
    E = y(1); I = y(2);
    sig = @(x) 1.0 ./ (1.0 + exp(-1.3 * (x - 4.0)));
    dE = (-E + (1.0 - E) * sig(16.0 * E - 12.0 * I + 2.6)) / 10.0;
    dI = (-I + (1.0 - I) * sig(15.0 * E - 3.0 * I + 0.2)) / 14.0;
    dydt = [dE; dI];
  end
end
