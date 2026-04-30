import { passwordRules, getPasswordStrength } from '../../utils/validators';
import './PasswordStrength.css';

export default function PasswordStrength({ password }) {
  if (!password) return null;
  const { score, label, color } = getPasswordStrength(password);

  return (
    <div className="pw-strength">
      <div className="pw-strength__bar-track">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="pw-strength__bar-segment"
            style={{ background: i <= score ? color : 'rgba(255,255,255,0.06)' }} />
        ))}
      </div>
      <span className="pw-strength__label" style={{ color }}>{label}</span>
      <ul className="pw-strength__rules">
        {passwordRules.map((rule, i) => (
          <li key={i} className={`pw-strength__rule ${rule.test(password) ? 'pw-strength__rule--pass' : ''}`}>
            <span>{rule.test(password) ? '✓' : '○'}</span>
            {rule.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
