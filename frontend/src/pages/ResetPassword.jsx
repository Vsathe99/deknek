import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import PasswordInput from '../components/ui/PasswordInput';
import PasswordStrength from '../components/ui/PasswordStrength';
import Button from '../components/ui/Button';
import { getPasswordStrength } from '../utils/validators';
import './Pages.css';

export default function ResetPassword() {
  const { token } = useParams();
  const { resetPassword } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const errs = {};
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
      await resetPassword(token, form.password);
      toast.success('Password reset successfully!');
      setSuccess(true);
      setTimeout(() => navigate('/login'), 3000);
    } catch (err) {
      const msg = err.response?.data?.message || 'Reset failed. The link may be expired.';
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

  if (success) {
    return (
      <div className="auth-page auth-page--success">
        <div className="auth-page__icon auth-page__icon--success">✅</div>
        <h1 className="auth-page__title">Password Reset!</h1>
        <p className="auth-page__subtitle">Your password has been updated successfully.</p>
        <p className="auth-page__hint">Redirecting to login...</p>
        <Link to="/login"><Button fullWidth>Go to Login</Button></Link>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <h1 className="auth-page__title">Set new password</h1>
      <p className="auth-page__subtitle">Choose a strong password for your account</p>

      <form onSubmit={handleSubmit} className="auth-page__form" noValidate>
        <PasswordInput label="New Password" id="reset-password" name="password"
          value={form.password} onChange={handleChange}
          placeholder="Create a strong password" error={errors.password}
          required autoComplete="new-password" />

        <PasswordStrength password={form.password} />

        <PasswordInput label="Confirm Password" id="reset-confirm" name="confirmPassword"
          value={form.confirmPassword} onChange={handleChange}
          placeholder="Repeat your password" error={errors.confirmPassword}
          required autoComplete="new-password" />

        {errors.general && <p className="auth-page__error">{errors.general}</p>}

        <Button type="submit" fullWidth isLoading={loading} size="lg">
          Reset Password
        </Button>
      </form>
    </div>
  );
}
