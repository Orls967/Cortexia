% MODEL-004: FitzHugh-Nagumo Phase-Plane Excitable Model
% Equations and default parameters of the CORTEXIA browser model.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-FITZHUGH-1961, REF-NAGUMO-1962. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_004();   columns of Y: V, W
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_004(T, dt)
  if nargin < 1, T = 200; end
  if nargin < 2, dt = 0.05; end
  p.a_FHN = 0.7;
  p.b_FHN = 0.8;
  p.eps_FHN = 0.08;
  p.I_amp = 0.5;
  p.t_on = 0;
  y = [-1.2; -0.625];
  n = round(T / dt);
  t = (0:n)' * dt;
  Y = zeros(n + 1, numel(y));
  for k = 1:n + 1
    y = events(t(k) + 1e-9, y, p);
    Y(k, :) = y';
    k1 = derivatives(t(k), y, p);
    k2 = derivatives(t(k) + dt / 2, y + dt / 2 * k1, p);
    k3 = derivatives(t(k) + dt / 2, y + dt / 2 * k2, p);
    k4 = derivatives(t(k) + dt, y + dt * k3, p);
    y = y + dt / 6 * (k1 + 2 * k2 + 2 * k3 + k4);
  end
end

function dy = derivatives(t, y, p)
  a_FHN = p.a_FHN; b_FHN = p.b_FHN; eps_FHN = p.eps_FHN; I_amp = p.I_amp; t_on = p.t_on;
  V = y(1); W = y(2);
  if t >= t_on
    I_ext = I_amp;
  else
    I_ext = 0;
  end
  dy = zeros(2, 1);
  dy(1) = V - V^3 / 3 - W + I_ext;
  dy(2) = eps_FHN * (V + a_FHN - b_FHN * W);
end

function y = events(t, y, p)
  % This model has no discontinuous events.
end
