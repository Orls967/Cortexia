% MODEL-027: Kuramoto Coupled Phase Oscillator Network
% Equations and default parameters of the CORTEXIA browser model. Eight oscillators coupled all-to-all; natural frequencies are Lorentzian quantiles around f0.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-KURAMOTO-1984, REF-BREAKSPEAR-2017. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_027();   columns of Y: th1, th2, th3, th4, th5, th6, th7, th8
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_027(T, dt)
  if nargin < 1, T = 2000; end
  if nargin < 2, dt = 0.5; end
  p.K_Kuramoto = 4;
  p.f0_Kuramoto = 10;
  p.gamma_Kuramoto = 1;
  y = [0.3; 2.1; 4.4; 5.9; 1.2; 3.3; 0.8; 2.7];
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
  K_Kuramoto = p.K_Kuramoto; f0_Kuramoto = p.f0_Kuramoto; gamma_Kuramoto = p.gamma_Kuramoto;
  th1 = y(1); th2 = y(2); th3 = y(3); th4 = y(4); th5 = y(5); th6 = y(6); th7 = y(7); th8 = y(8);
  sum_c = cos(th1) + cos(th2) + cos(th3) + cos(th4) + cos(th5) + cos(th6) + cos(th7) + cos(th8);
  sum_s = sin(th1) + sin(th2) + sin(th3) + sin(th4) + sin(th5) + sin(th6) + sin(th7) + sin(th8);
  R_order = sqrt(sum_c^2 + sum_s^2) / 8;
  dy = zeros(8, 1);
  dy(1) = 0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * -5.027339492 + K_Kuramoto / 8 * (sum_s * cos(th1) - sum_c * sin(th1)));
  dy(2) = 0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * -1.496605763 + K_Kuramoto / 8 * (sum_s * cos(th2) - sum_c * sin(th2)));
  dy(3) = 0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * -0.6681786379 + K_Kuramoto / 8 * (sum_s * cos(th3) - sum_c * sin(th3)));
  dy(4) = 0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * -0.1989123674 + K_Kuramoto / 8 * (sum_s * cos(th4) - sum_c * sin(th4)));
  dy(5) = 0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * 0.1989123674 + K_Kuramoto / 8 * (sum_s * cos(th5) - sum_c * sin(th5)));
  dy(6) = 0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * 0.6681786379 + K_Kuramoto / 8 * (sum_s * cos(th6) - sum_c * sin(th6)));
  dy(7) = 0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * 1.496605763 + K_Kuramoto / 8 * (sum_s * cos(th7) - sum_c * sin(th7)));
  dy(8) = 0.001 * (6.283185307179586 * f0_Kuramoto + gamma_Kuramoto * 5.027339492 + K_Kuramoto / 8 * (sum_s * cos(th8) - sum_c * sin(th8)));
end

function y = events(t, y, p)
  % This model has no discontinuous events.
end
