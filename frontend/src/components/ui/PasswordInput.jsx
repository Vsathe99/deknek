import { useState } from 'react';
import './Input.css';
import './PasswordInput.css';

export default function PasswordInput({
  label = 'Password', id, name, value, onChange, onBlur,
  placeholder = 'Enter your password', error, required = false, autoComplete,
}) {
  const [focused, setFocused] = useState(false);
  const [show, setShow] = useState(false);

  return (
    <div className={`input-group ${error ? 'input-group--error' : ''} ${focused ? 'input-group--focused' : ''}`}>
      {label && <label htmlFor={id} className="input-group__label">{label}{required && <span className="input-group__required">*</span>}</label>}
      <div className="input-group__wrapper">
        <span className="input-group__icon">🔒</span>
        <input
          type={show ? 'text' : 'password'} id={id} name={name || id} value={value}
          onChange={onChange} onFocus={() => setFocused(true)}
          onBlur={(e) => { setFocused(false); onBlur?.(e); }}
          placeholder={placeholder} required={required} autoComplete={autoComplete}
          className="input-group__input"
        />
        <button type="button" className="password-toggle" onClick={() => setShow(!show)}
          tabIndex={-1} aria-label={show ? 'Hide password' : 'Show password'}>
          {show ? '🙈' : '👁️'}
        </button>
      </div>
      {error && <p className="input-group__error">{error}</p>}
    </div>
  );
}
