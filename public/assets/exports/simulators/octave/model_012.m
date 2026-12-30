% MODEL-012: Alpha-Function Postsynaptic Conductance Model
% Equations and default parameters of the CORTEXIA browser model. Current clamp: the postsynaptic membrane is free to depolarize.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-DAYAN-2001, REF-DESTEXHE-1994. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_012();   columns of Y: z, g_syn, V, t_next, n_left
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_012(T, dt)
  if nargin < 1, T = 50; end
  if nargin < 2, dt = 0.1; end
  p.g_max_alpha = 2;
  p.tau_alpha = 2;
  p.E_rev = 0;
  p.C_post = 200;
  p.gL_post = 10;
  p.EL_post = -70;
  p.t_interval = 20;
  y = [0; 0; -70; 10; 1];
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
  g_max_alpha = p.g_max_alpha; tau_alpha = p.tau_alpha; E_rev = p.E_rev; C_post = p.C_post; gL_post = p.gL_post; EL_post = p.EL_post; t_interval = p.t_interval;
  z = y(1); g_syn = y(2); V = y(3); t_next = y(4); n_left = y(5);

  dy = zeros(5, 1);
  dy(1) = -z / tau_alpha;
  dy(2) = (g_max_alpha * z - g_syn) / tau_alpha;
  dy(3) = (-gL_post * (V - EL_post) - g_syn * (V - E_rev)) / C_post;
  dy(4) = 0;
  dy(5) = 0;
end

function y = events(t, y, p)
  g_max_alpha = p.g_max_alpha; tau_alpha = p.tau_alpha; E_rev = p.E_rev; C_post = p.C_post; gL_post = p.gL_post; EL_post = p.EL_post; t_interval = p.t_interval;
  z = y(1); g_syn = y(2); V = y(3); t_next = y(4); n_left = y(5);

  if t >= t_next && n_left > 0
    y(1) = z + exp(1);
    y(4) = t_next + t_interval;
    y(5) = n_left - 1;
  end
end
