import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import Input from '../components/ui/Input';
import PasswordInput from '../components/ui/PasswordInput';
import PasswordStrength from '../components/ui/PasswordStrength';
import Button from '../components/ui/Button';
import { isValidEmail, getPasswordStrength } from '../utils/validators';
import './Pages.css';

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.email) errs.email = 'Email is required';
    else if (!isValidEmail(form.email)) errs.email = 'Enter a valid email';
    if (!form.password) errs.password = 'Password is required';
    else if (getPasswordStrength(form.password).score < 5)
      errs.password = 'Password does not meet all requirements';
    if (form.password !== form.confirmPassword)
      errs.confirmPassword = 'Passwords do not match';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await signup(form.email, form.password, form.name);
      toast.success('Account created successfully! Please log in.');
      navigate('/login');
    } catch (err) {
      const msg = err.response?.data?.message || 'Signup failed.';
      toast.error(msg);
      setErrors({ general: msg });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleBlur = (e) => {
    if (e.target.name === 'email' && e.target.value) {
      if (!isValidEmail(e.target.value)) {
        setErrors((prev) => ({ ...prev, email: 'Please enter a valid email address' }));
      }
    }
  };

  return (
    <div className="auth-page">
      <h1 className="auth-page__title">Create account</h1>
      <p className="auth-page__subtitle">Start your journey with Deknek</p>

      <form onSubmit={handleSubmit} className="auth-page__form" noValidate>
        <Input label="Name" id="signup-name" name="name" value={form.name}
          onChange={handleChange} placeholder="Your name (optional)"
          autoComplete="name" icon="👤" />

        <Input label="Email" id="signup-email" name="email" type="email"
          value={form.email} onChange={handleChange} onBlur={handleBlur} placeholder="you@example.com"
          error={errors.email} required autoComplete="email" icon="✉️" />

        <PasswordInput label="Password" id="signup-password" name="password"
          value={form.password} onChange={handleChange}
          placeholder="Create a strong password" error={errors.password}
          required autoComplete="new-password" />

        <PasswordStrength password={form.password} />

        <PasswordInput label="Confirm Password" id="signup-confirm" name="confirmPassword"
          value={form.confirmPassword} onChange={handleChange}
          placeholder="Repeat your password" error={errors.confirmPassword}
          required autoComplete="new-password" />

        <Button type="submit" fullWidth isLoading={loading} size="lg">
          Create Account
        </Button>
      </form>

      <p className="auth-page__switch">
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    </div>
  );
}
