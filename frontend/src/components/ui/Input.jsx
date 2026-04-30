import { useState } from 'react';
import './Input.css';

export default function Input({
  label, type = 'text', id, name, value, onChange, onBlur,
  placeholder, error, disabled = false, required = false, autoComplete, icon,
}) {
  const [focused, setFocused] = useState(false);

  return (
    <div className={`input-group ${error ? 'input-group--error' : ''} ${focused ? 'input-group--focused' : ''}`}>
      {label && <label htmlFor={id} className="input-group__label">{label}{required && <span className="input-group__required">*</span>}</label>}
      <div className="input-group__wrapper">
        {icon && <span className="input-group__icon">{icon}</span>}
        <input
          type={type} id={id} name={name || id} value={value} onChange={onChange}
          onFocus={() => setFocused(true)} onBlur={(e) => { setFocused(false); onBlur?.(e); }}
          placeholder={placeholder} disabled={disabled} required={required}
          autoComplete={autoComplete} className="input-group__input"
        />
      </div>
      {error && <p className="input-group__error">{error}</p>}
    </div>
  );
}
