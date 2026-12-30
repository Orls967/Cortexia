% MODEL-018: Jansen-Rit Cortical Column Neural Mass Model
% Equations and default parameters of the CORTEXIA browser model. The random pulse input is replaced by its mean, p_mean. EEG signal = y1 - y2.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-JANSEN-RIT-1995, REF-BUZSAKI-2012. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_018();   columns of Y: y0, y1, y2, y3, y4, y5
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_018(T, dt)
  if nargin < 1, T = 3000; end
  if nargin < 2, dt = 0.5; end
  p.A_JR = 3.25;
  p.B_JR = 22;
  p.C_JR = 135;
  p.a_rate = 100;
  p.b_rate = 50;
  p.p_mean = 220;
  p.v0 = 6;
  p.e0 = 2.5;
  p.r_slope = 0.56;
  y = [0; 0; 0; 0; 0; 0];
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
  A_JR = p.A_JR; B_JR = p.B_JR; C_JR = p.C_JR; a_rate = p.a_rate; b_rate = p.b_rate; p_mean = p.p_mean; v0 = p.v0; e0 = p.e0; r_slope = p.r_slope;
  y0 = y(1); y1 = y(2); y2 = y(3); y3 = y(4); y4 = y(5); y5 = y(6);
  S_pyr = 2 * e0 / (1 + exp(r_slope * (v0 - (y1 - y2))));
  S_exc = 2 * e0 / (1 + exp(r_slope * (v0 - C_JR * y0)));
  S_inh = 2 * e0 / (1 + exp(r_slope * (v0 - 0.25 * C_JR * y0)));
  dy = zeros(6, 1);
  dy(1) = 0.001 * y3;
  dy(2) = 0.001 * y4;
  dy(3) = 0.001 * y5;
  dy(4) = 0.001 * (A_JR * a_rate * S_pyr - 2 * a_rate * y3 - a_rate^2 * y0);
  dy(5) = 0.001 * (A_JR * a_rate * (p_mean + 0.8 * C_JR * S_exc) - 2 * a_rate * y4 - a_rate^2 * y1);
  dy(6) = 0.001 * (B_JR * b_rate * 0.25 * C_JR * S_inh - 2 * b_rate * y5 - b_rate^2 * y2);
end

function y = events(t, y, p)
  % This model has no discontinuous events.
end
