/**
 * Password validation rules.
 */
export const passwordRules = [
  { test: (v) => v.length >= 8, label: 'At least 8 characters' },
  { test: (v) => /[A-Z]/.test(v), label: 'One uppercase letter' },
  { test: (v) => /[a-z]/.test(v), label: 'One lowercase letter' },
  { test: (v) => /[0-9]/.test(v), label: 'One number' },
  { test: (v) => /[^A-Za-z0-9]/.test(v), label: 'One special character' },
];

/**
 * Get password strength: 0–5 score, label, and color.
 */
export const getPasswordStrength = (password) => {
  if (!password) return { score: 0, label: '', color: '' };
  const passed = passwordRules.filter((r) => r.test(password)).length;
  if (passed <= 1) return { score: passed, label: 'Very weak', color: '#ef4444' };
  if (passed === 2) return { score: 2, label: 'Weak', color: '#f59e0b' };
  if (passed === 3) return { score: 3, label: 'Fair', color: '#eab308' };
  if (passed === 4) return { score: 4, label: 'Strong', color: '#22c55e' };
  return { score: 5, label: 'Very strong', color: '#10b981' };
};

/**
 * Validate email format.
 */
export const isValidEmail = (email) => /^\S+@\S+\.\S+$/.test(email);
