% MODEL-026: Dopamine Reward-Prediction-Error (TD-RL) Three-Factor Model
% Equations and default parameters of the CORTEXIA browser model. Two within-trial states (cue, delay) before the reward, one trial every 1000 ms. Traces are cleared at the cue.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-SCHULTZ-1997, REF-SUTTON-BARTO-2018. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_026();   columns of Y: w0, w1, e0, t_a, t_b
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_026(T, dt)
  if nargin < 1, T = 100000; end
  if nargin < 2, dt = 1; end
  p.alpha_TDRL = 0.15;
  p.gamma_TDRL = 0.95;
  p.tau_e_TDRL = 1000;
  p.bin_ms = 100;
  p.reward = 1;
  p.trial_ms = 1000;
  y = [0; 0; 0; 500; 600];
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
  alpha_TDRL = p.alpha_TDRL; gamma_TDRL = p.gamma_TDRL; tau_e_TDRL = p.tau_e_TDRL; bin_ms = p.bin_ms; reward = p.reward; trial_ms = p.trial_ms;
  w0 = y(1); w1 = y(2); e0 = y(3); t_a = y(4); t_b = y(5);
  delta_1 = gamma_TDRL * w1 - w0;
  delta_2 = reward - w1;
  dy = zeros(5, 1);
  dy(1) = 0;
  dy(2) = 0;
  dy(3) = -e0 / tau_e_TDRL;
  dy(4) = 0;
  dy(5) = 0;
end

function y = events(t, y, p)
  alpha_TDRL = p.alpha_TDRL; gamma_TDRL = p.gamma_TDRL; tau_e_TDRL = p.tau_e_TDRL; bin_ms = p.bin_ms; reward = p.reward; trial_ms = p.trial_ms;
  w0 = y(1); w1 = y(2); e0 = y(3); t_a = y(4); t_b = y(5);
  delta_1 = gamma_TDRL * w1 - w0;
  delta_2 = reward - w1;
  if t >= t_a
    y(1) = w0 + alpha_TDRL * delta_1;
    y(3) = 1;
    y(4) = t_a + trial_ms;
  end
  alpha_TDRL = p.alpha_TDRL; gamma_TDRL = p.gamma_TDRL; tau_e_TDRL = p.tau_e_TDRL; bin_ms = p.bin_ms; reward = p.reward; trial_ms = p.trial_ms;
  w0 = y(1); w1 = y(2); e0 = y(3); t_a = y(4); t_b = y(5);
  delta_1 = gamma_TDRL * w1 - w0;
  delta_2 = reward - w1;
  if t >= t_b
    y(1) = w0 + alpha_TDRL * delta_2 * e0;
    y(2) = w1 + alpha_TDRL * delta_2;
    y(5) = t_b + trial_ms;
  end
end
