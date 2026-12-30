% MODEL-003: Connor-Stevens Transient A-Current Conductance Model
% Equations and default parameters of the CORTEXIA browser model.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-DAYAN-2001. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_003();   columns of Y: V, m, h, n, a, b
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_003(T, dt)
  if nargin < 1, T = 300; end
  if nargin < 2, dt = 0.01; end
  p.g_A_max = 47.7;
  p.E_A = -75;
  p.g_Na_CS = 120;
  p.g_K_CS = 20;
  p.g_L_CS = 0.3;
  p.C_m_CS = 1;
  p.E_Na_CS = 55;
  p.E_K_CS = -72;
  p.E_L_CS = -17;
  p.I_amp = 12;
  p.t_on = 20;
  y = [-68; 0.010041258; 0.96602141; 0.15562712; 0.54031151; 0.28913062];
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
  g_A_max = p.g_A_max; E_A = p.E_A; g_Na_CS = p.g_Na_CS; g_K_CS = p.g_K_CS; g_L_CS = p.g_L_CS; C_m_CS = p.C_m_CS; E_Na_CS = p.E_Na_CS; E_K_CS = p.E_K_CS; E_L_CS = p.E_L_CS; I_amp = p.I_amp; t_on = p.t_on;
  V = y(1); m = y(2); h = y(3); n = y(4); a = y(5); b = y(6);
  if t >= t_on
    I_ext = I_amp;
  else
    I_ext = 0;
  end
  x_lm = 0.1 * (V + 29.7);
  if abs(x_lm) < 0.000001
    lm = 1 + x_lm / 2;
  else
    lm = x_lm / (1 - exp(-x_lm));
  end
  am = 3.8 * lm;
  bm = 15.2 * exp(-0.0556 * (V + 54.7));
  ah = 0.266 * exp(-0.05 * (V + 48));
  bh = 3.8 / (1 + exp(-0.1 * (V + 18)));
  x_ln = 0.1 * (V + 45.7);
  if abs(x_ln) < 0.000001
    ln = 1 + x_ln / 2;
  else
    ln = x_ln / (1 - exp(-x_ln));
  end
  an = 0.2 * ln;
  bn = 0.25 * exp(-0.0125 * (V + 55.7));
  a_ss = (0.0761 * exp(0.0314 * (V + 94.22)) / (1 + exp(0.0346 * (V + 1.17))))^(1 / 3);
  tau_a = 0.3632 + 1.158 / (1 + exp(0.0497 * (V + 55.96)));
  b_ss = (1 / (1 + exp(0.0688 * (V + 53.3))))^4;
  tau_b = 1.24 + 2.678 / (1 + exp(0.0624 * (V + 50)));
  dy = zeros(6, 1);
  dy(1) = (I_ext - g_Na_CS * m^3 * h * (V - E_Na_CS) - g_K_CS * n^4 * (V - E_K_CS) - g_A_max * a^3 * b * (V - E_A) - g_L_CS * (V - E_L_CS)) / C_m_CS;
  dy(2) = am * (1 - m) - bm * m;
  dy(3) = ah * (1 - h) - bh * h;
  dy(4) = an * (1 - n) - bn * n;
  dy(5) = (a_ss - a) / tau_a;
  dy(6) = (b_ss - b) / tau_b;
end

function y = events(t, y, p)
  % This model has no discontinuous events.
end
