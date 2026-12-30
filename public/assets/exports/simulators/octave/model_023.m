% MODEL-023: Rate-Based Hebbian, Oja PCA & BCM Plasticity Model
% Equations and default parameters of the CORTEXIA browser model. Oja's rule averaged over the input distribution: the random inputs enter through their covariance matrix.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-OJA-1982, REF-BCM-1982, REF-DAYAN-2001. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_023();   columns of Y: w1, w2
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_023(T, dt)
  if nargin < 1, T = 20000; end
  if nargin < 2, dt = 1; end
  p.alpha_Oja = 1;
  p.tau_w = 500;
  p.rho_in = 0.8;
  p.sigma_1 = 1;
  p.sigma_2 = 0.7;
  y = [0.5; 0.2];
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
  alpha_Oja = p.alpha_Oja; tau_w = p.tau_w; rho_in = p.rho_in; sigma_1 = p.sigma_1; sigma_2 = p.sigma_2;
  w1 = y(1); w2 = y(2);
  C12 = rho_in * sigma_1 * sigma_2;
  Cw1 = sigma_1^2 * w1 + C12 * w2;
  Cw2 = C12 * w1 + sigma_2^2 * w2;
  y2_mean = w1 * Cw1 + w2 * Cw2;
  dy = zeros(2, 1);
  dy(1) = (Cw1 - alpha_Oja * y2_mean * w1) / tau_w;
  dy(2) = (Cw2 - alpha_Oja * y2_mean * w2) / tau_w;
end

function y = events(t, y, p)
  % This model has no discontinuous events.
end
