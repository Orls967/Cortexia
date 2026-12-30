% MODEL-024: Pair-Based & Triplet Spike-Timing-Dependent Plasticity (STDP)
% Equations and default parameters of the CORTEXIA browser model.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-BI-POO-1998, REF-GERSTNER-2014. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_024();   columns of Y: w, x_pre, y_post, t_pre, n_pre, t_post, n_post
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_024(T, dt)
  if nargin < 1, T = 12500; end
  if nargin < 2, dt = 0.1; end
  p.tau_plus_STDP = 16.8;
  p.tau_minus_STDP = 33.7;
  p.A_plus_STDP = 0.01;
  p.A_minus_STDP = 0.0105;
  p.w_min = 0;
  p.w_max = 1;
  p.t_interval = 200;
  y = [0.5; 0; 0; 150; 60; 160; 60];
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
  tau_plus_STDP = p.tau_plus_STDP; tau_minus_STDP = p.tau_minus_STDP; A_plus_STDP = p.A_plus_STDP; A_minus_STDP = p.A_minus_STDP; w_min = p.w_min; w_max = p.w_max; t_interval = p.t_interval;
  w = y(1); x_pre = y(2); y_post = y(3); t_pre = y(4); n_pre = y(5); t_post = y(6); n_post = y(7);
  if w - A_minus_STDP * y_post < w_min
    w_dep = w_min;
  else
    w_dep = w - A_minus_STDP * y_post;
  end
  if w + A_plus_STDP * x_pre > w_max
    w_pot = w_max;
  else
    w_pot = w + A_plus_STDP * x_pre;
  end
  dy = zeros(7, 1);
  dy(1) = 0;
  dy(2) = -x_pre / tau_plus_STDP;
  dy(3) = -y_post / tau_minus_STDP;
  dy(4) = 0;
  dy(5) = 0;
  dy(6) = 0;
  dy(7) = 0;
end

function y = events(t, y, p)
  tau_plus_STDP = p.tau_plus_STDP; tau_minus_STDP = p.tau_minus_STDP; A_plus_STDP = p.A_plus_STDP; A_minus_STDP = p.A_minus_STDP; w_min = p.w_min; w_max = p.w_max; t_interval = p.t_interval;
  w = y(1); x_pre = y(2); y_post = y(3); t_pre = y(4); n_pre = y(5); t_post = y(6); n_post = y(7);
  if w - A_minus_STDP * y_post < w_min
    w_dep = w_min;
  else
    w_dep = w - A_minus_STDP * y_post;
  end
  if w + A_plus_STDP * x_pre > w_max
    w_pot = w_max;
  else
    w_pot = w + A_plus_STDP * x_pre;
  end
  if t >= t_pre && n_pre > 0
    y(1) = w_dep;
    y(2) = x_pre + 1;
    y(4) = t_pre + t_interval;
    y(5) = n_pre - 1;
  end
  tau_plus_STDP = p.tau_plus_STDP; tau_minus_STDP = p.tau_minus_STDP; A_plus_STDP = p.A_plus_STDP; A_minus_STDP = p.A_minus_STDP; w_min = p.w_min; w_max = p.w_max; t_interval = p.t_interval;
  w = y(1); x_pre = y(2); y_post = y(3); t_pre = y(4); n_pre = y(5); t_post = y(6); n_post = y(7);
  if w - A_minus_STDP * y_post < w_min
    w_dep = w_min;
  else
    w_dep = w - A_minus_STDP * y_post;
  end
  if w + A_plus_STDP * x_pre > w_max
    w_pot = w_max;
  else
    w_pot = w + A_plus_STDP * x_pre;
  end
  if t >= t_post && n_post > 0
    y(1) = w_pot;
    y(3) = y_post + 1;
    y(6) = t_post + t_interval;
    y(7) = n_post - 1;
  end
end
