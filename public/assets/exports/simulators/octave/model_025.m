% MODEL-025: Multiplicative Homeostatic Synaptic Scaling Model
% Equations and default parameters of the CORTEXIA browser model.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-TURRIGIANO-2008. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_025();   columns of Y: r_bar, w1, w2, w3, w4, w5, w6, w7, w8
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_025(T, dt)
  if nargin < 1, T = 60000; end
  if nargin < 2, dt = 10; end
  p.r_target_Homeo = 5;
  p.tau_H_Homeo = 5000;
  p.tau_r = 1000;
  p.gamma_H = 0.25;
  p.x_in = 1.25;
  p.input_scale = 0.5;
  p.t_perturb = 5000;
  y = [5; 0.2; 0.285714286; 0.371428571; 0.457142857; 0.542857143; 0.628571429; 0.714285714; 0.8];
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
  r_target_Homeo = p.r_target_Homeo; tau_H_Homeo = p.tau_H_Homeo; tau_r = p.tau_r; gamma_H = p.gamma_H; x_in = p.x_in; input_scale = p.input_scale; t_perturb = p.t_perturb;
  r_bar = y(1); w1 = y(2); w2 = y(3); w3 = y(4); w4 = y(5); w5 = y(6); w6 = y(7); w7 = y(8); w8 = y(9);
  if t >= t_perturb
    gain = input_scale;
  else
    gain = 1;
  end
  rate = x_in * gain * (w1 + w2 + w3 + w4 + w5 + w6 + w7 + w8);
  err = gamma_H * (r_target_Homeo - r_bar) / tau_H_Homeo;
  dy = zeros(9, 1);
  dy(1) = (rate - r_bar) / tau_r;
  dy(2) = err * w1;
  dy(3) = err * w2;
  dy(4) = err * w3;
  dy(5) = err * w4;
  dy(6) = err * w5;
  dy(7) = err * w6;
  dy(8) = err * w7;
  dy(9) = err * w8;
end

function y = events(t, y, p)
  % This model has no discontinuous events.
end
