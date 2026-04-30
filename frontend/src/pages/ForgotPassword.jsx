import { useState } from 'react';
import { Link } from 'react-router';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { isValidEmail } from '../utils/validators';
import './Pages.css';

export default function ForgotPassword() {
  const { forgotPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !isValidEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }
    setLoading(true);
    try {
      await forgotPassword(email);
      toast.success('Reset link sent!');
      setSent(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="auth-page auth-page--success">
        <div className="auth-page__icon">📧</div>
        <h1 className="auth-page__title">Check your email</h1>
        <p className="auth-page__subtitle">
          If an account exists for <strong>{email}</strong>, we&apos;ve sent
          a password reset link. The link expires in 1 hour.
        </p>
        <Link to="/login"><Button variant="ghost" fullWidth>Back to Login</Button></Link>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <h1 className="auth-page__title">Forgot password?</h1>
      <p className="auth-page__subtitle">Enter your email and we&apos;ll send a reset link</p>
      <form onSubmit={handleSubmit} className="auth-page__form" noValidate>
        <Input label="Email" id="forgot-email" type="email" value={email}
          onChange={(e) => { setEmail(e.target.value); setError(''); }}
          placeholder="you@example.com" error={error} required icon="✉️" />
        <Button type="submit" fullWidth isLoading={loading} size="lg">Send Reset Link</Button>
      </form>
      <p className="auth-page__switch">
        Remember your password? <Link to="/login">Sign in</Link>
      </p>
    </div>
  );
}
