% MODEL-028: Connectome Graph Diffusion & Structural-to-Functional Model
% Equations and default parameters of the CORTEXIA browser model. Ring lattice of 10 regions (4 neighbours each) without noise: decay of a pulse given to region 1.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-SANZ-LEON-2013, REF-RUBINOV-2010, REF-BREAKSPEAR-2017. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_028();   columns of Y: x1, x2, x3, x4, x5, x6, x7, x8, x9, x10
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_028(T, dt)
  if nargin < 1, T = 300; end
  if nargin < 2, dt = 0.5; end
  p.G_Connectome = 0.65;
  p.tau_x = 20;
  y = [1; 0; 0; 0; 0; 0; 0; 0; 0; 0];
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
  G_Connectome = p.G_Connectome; tau_x = p.tau_x;
  x1 = y(1); x2 = y(2); x3 = y(3); x4 = y(4); x5 = y(5); x6 = y(6); x7 = y(7); x8 = y(8); x9 = y(9); x10 = y(10);

  dy = zeros(10, 1);
  dy(1) = (-x1 + G_Connectome * 0.25 * (x2 + x3 + x9 + x10)) / tau_x;
  dy(2) = (-x2 + G_Connectome * 0.25 * (x3 + x4 + x10 + x1)) / tau_x;
  dy(3) = (-x3 + G_Connectome * 0.25 * (x4 + x5 + x1 + x2)) / tau_x;
  dy(4) = (-x4 + G_Connectome * 0.25 * (x5 + x6 + x2 + x3)) / tau_x;
  dy(5) = (-x5 + G_Connectome * 0.25 * (x6 + x7 + x3 + x4)) / tau_x;
  dy(6) = (-x6 + G_Connectome * 0.25 * (x7 + x8 + x4 + x5)) / tau_x;
  dy(7) = (-x7 + G_Connectome * 0.25 * (x8 + x9 + x5 + x6)) / tau_x;
  dy(8) = (-x8 + G_Connectome * 0.25 * (x9 + x10 + x6 + x7)) / tau_x;
  dy(9) = (-x9 + G_Connectome * 0.25 * (x10 + x1 + x7 + x8)) / tau_x;
  dy(10) = (-x10 + G_Connectome * 0.25 * (x1 + x2 + x8 + x9)) / tau_x;
end

function y = events(t, y, p)
  % This model has no discontinuous events.
end
