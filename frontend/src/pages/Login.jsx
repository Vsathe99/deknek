import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import Input from '../components/ui/Input';
import PasswordInput from '../components/ui/PasswordInput';
import Button from '../components/ui/Button';
import { isValidEmail } from '../utils/validators';
import './Pages.css';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.email) errs.email = 'Email is required';
    else if (!isValidEmail(form.email)) errs.email = 'Enter a valid email';
    if (!form.password) errs.password = 'Password is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success('Welcome back!');
      navigate('/dashboard');
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Please try again.';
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
      <h1 className="auth-page__title">Welcome back</h1>
      <p className="auth-page__subtitle">Sign in to your account to continue</p>

      <form onSubmit={handleSubmit} className="auth-page__form" noValidate>
        <Input label="Email" id="login-email" name="email" type="email"
          value={form.email} onChange={handleChange} onBlur={handleBlur} placeholder="you@example.com"
          error={errors.email} required autoComplete="email" icon="✉️" />

        <PasswordInput label="Password" id="login-password" name="password"
          value={form.password} onChange={handleChange}
          placeholder="Enter your password" error={errors.password}
          required autoComplete="current-password" />

        <div className="auth-page__forgot">
          <Link to="/forgot-password">Forgot password?</Link>
        </div>

        <Button type="submit" fullWidth isLoading={loading} size="lg">
          Sign In
        </Button>
      </form>

      <p className="auth-page__switch">
        Don&apos;t have an account? <Link to="/signup">Create one</Link>
      </p>
    </div>
  );
}
