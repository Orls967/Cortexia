% MODEL-019: Wong-Wang Two-Population Decision Attractor Model
% Equations and default parameters of the CORTEXIA browser model. Without the synaptic noise of the app, so the stronger input always wins.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-GERSTNER-2014. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_019();   columns of Y: S1, S2
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_019(T, dt)
  if nargin < 1, T = 3500; end
  if nargin < 2, dt = 0.5; end
  p.J_self_WW = 0.2609;
  p.J_cross_WW = 0.0497;
  p.coherence = 6.4;
  p.mu0 = 30;
  p.stim_on = 500;
  p.stim_dur = 2000;
  p.I0 = 0.3255;
  p.tau_S = 100;
  p.gamma_WW = 0.641;
  y = [0.1; 0.1];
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
  J_self_WW = p.J_self_WW; J_cross_WW = p.J_cross_WW; coherence = p.coherence; mu0 = p.mu0; stim_on = p.stim_on; stim_dur = p.stim_dur; I0 = p.I0; tau_S = p.tau_S; gamma_WW = p.gamma_WW;
  S1 = y(1); S2 = y(2);
  if t >= stim_on && t < stim_on + stim_dur
    gate = 1;
  else
    gate = 0;
  end
  x_in1 = J_self_WW * S1 - J_cross_WW * S2 + I0 + gate * 0.00052 * mu0 * (1 + coherence / 100);
  x_in2 = J_self_WW * S2 - J_cross_WW * S1 + I0 + gate * 0.00052 * mu0 * (1 - coherence / 100);
  u1 = 270 * x_in1 - 108;
  if abs(u1) < 0.000001
    r1 = 1 / 0.154;
  else
    r1 = u1 / (1 - exp(-0.154 * u1));
  end
  u2 = 270 * x_in2 - 108;
  if abs(u2) < 0.000001
    r2 = 1 / 0.154;
  else
    r2 = u2 / (1 - exp(-0.154 * u2));
  end
  dy = zeros(2, 1);
  dy(1) = -S1 / tau_S + (1 - S1) * gamma_WW * r1 * 0.001;
  dy(2) = -S2 / tau_S + (1 - S2) * gamma_WW * r2 * 0.001;
end

function y = events(t, y, p)
  % This model has no discontinuous events.
end
