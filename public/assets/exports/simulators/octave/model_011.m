% MODEL-011: Single-Exponential Current-Based Synapse
% Equations and default parameters of the CORTEXIA browser model.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-DAYAN-2001. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_011();   columns of Y: s_syn, V, t_next, n_left
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_011(T, dt)
  if nargin < 1, T = 100; end
  if nargin < 2, dt = 0.1; end
  p.tau_syn_cuba = 5;
  p.w_syn_cuba = 50;
  p.C_post = 200;
  p.gL_post = 10;
  p.EL_post = -70;
  p.t_interval = 20;
  y = [0; -70; 11.5; 1];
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
  tau_syn_cuba = p.tau_syn_cuba; w_syn_cuba = p.w_syn_cuba; C_post = p.C_post; gL_post = p.gL_post; EL_post = p.EL_post; t_interval = p.t_interval;
  s_syn = y(1); V = y(2); t_next = y(3); n_left = y(4);

  dy = zeros(4, 1);
  dy(1) = -s_syn / tau_syn_cuba;
  dy(2) = (-gL_post * (V - EL_post) + w_syn_cuba * s_syn) / C_post;
  dy(3) = 0;
  dy(4) = 0;
end

function y = events(t, y, p)
  tau_syn_cuba = p.tau_syn_cuba; w_syn_cuba = p.w_syn_cuba; C_post = p.C_post; gL_post = p.gL_post; EL_post = p.EL_post; t_interval = p.t_interval;
  s_syn = y(1); V = y(2); t_next = y(3); n_left = y(4);

  if t >= t_next && n_left > 0
    y(1) = s_syn + 1;
    y(3) = t_next + t_interval;
    y(4) = n_left - 1;
  end
end
