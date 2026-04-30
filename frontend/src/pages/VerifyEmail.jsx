import { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import './Pages.css';

export default function VerifyEmail() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { verifyEmail } = useAuth();
  
  const [email, setEmail] = useState(state?.email || '');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !otp) {
      toast.error('Email and OTP are required.');
      return;
    }
    setLoading(true);
    try {
      await verifyEmail(email, otp);
      toast.success('Email verified successfully!');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Verification failed. Please check your OTP.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-page__icon" style={{ textAlign: 'center' }}>🛡️</div>
      <h1 className="auth-page__title" style={{ textAlign: 'center' }}>Verify your email</h1>
      <p className="auth-page__subtitle" style={{ textAlign: 'center' }}>
        Enter the 6-digit code we sent to your email.
      </p>

      <form onSubmit={handleSubmit} className="auth-page__form">
        <Input 
          label="Email" 
          id="verify-email" 
          name="email"
          type="email"
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          placeholder="you@example.com" 
          required 
          icon="✉️" 
          disabled={!!state?.email}
        />
        <Input 
          label="6-Digit OTP" 
          id="verify-otp" 
          name="otp"
          type="text"
          value={otp} 
          onChange={(e) => setOtp(e.target.value)} 
          placeholder="123456" 
          required 
          icon="🔑" 
          maxLength={6}
        />
        <Button type="submit" fullWidth isLoading={loading} size="lg">
          Verify Account
        </Button>
      </form>

      <p className="auth-page__switch">
        Back to <Link to="/login">Sign in</Link>
      </p>
    </div>
  );
}
