import { useAuth } from '../context/AuthContext';
import './Pages.css';

export default function Dashboard() {
  const { user } = useAuth();

  const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
  }) : 'N/A';

  return (
    <div className="dashboard animate-fade-in">
      <div className="dashboard__header">
        <h1 className="dashboard__title">
          Welcome{user?.name ? `, ${user.name}` : ''}! 👋
        </h1>
        <p className="dashboard__subtitle">Here&apos;s your account overview</p>
      </div>

      <div className="dashboard__grid">
        {/* Profile Card */}
        <div className="dash-card dash-card--profile">
          <div className="dash-card__avatar">
            {(user?.name?.[0] || user?.email?.[0] || 'U').toUpperCase()}
          </div>
          <h2 className="dash-card__name">{user?.name || 'User'}</h2>
          <p className="dash-card__email">{user?.email}</p>
          <div className="dash-card__badge dash-card__badge--verified">
            ✓ Email Verified
          </div>
        </div>

        {/* Account Info */}
        <div className="dash-card">
          <h3 className="dash-card__title">Account Details</h3>
          <div className="dash-card__info-grid">
            <div className="dash-card__info-item">
              <span className="dash-card__info-label">Email</span>
              <span className="dash-card__info-value">{user?.email}</span>
            </div>
            <div className="dash-card__info-item">
              <span className="dash-card__info-label">Status</span>
              <span className="dash-card__info-value" style={{color: 'var(--success)'}}>
                Active
              </span>
            </div>
            <div className="dash-card__info-item">
              <span className="dash-card__info-label">Joined</span>
              <span className="dash-card__info-value">{formatDate(user?.createdAt)}</span>
            </div>
            <div className="dash-card__info-item">
              <span className="dash-card__info-label">Last Login</span>
              <span className="dash-card__info-value">{formatDate(user?.lastLogin)}</span>
            </div>
          </div>
        </div>

        {/* Security Card */}
        <div className="dash-card">
          <h3 className="dash-card__title">Security</h3>
          <div className="dash-card__security">
            <div className="dash-card__sec-item">
              <div className="dash-card__sec-icon dash-card__sec-icon--ok">🔒</div>
              <div>
                <p className="dash-card__sec-name">Password</p>
                <p className="dash-card__sec-desc">Secured with bcrypt hashing</p>
              </div>
            </div>
            <div className="dash-card__sec-item">
              <div className="dash-card__sec-icon dash-card__sec-icon--ok">✉️</div>
              <div>
                <p className="dash-card__sec-name">Email Verification</p>
                <p className="dash-card__sec-desc">Verified</p>
              </div>
            </div>
            <div className="dash-card__sec-item">
              <div className="dash-card__sec-icon dash-card__sec-icon--ok">🍪</div>
              <div>
                <p className="dash-card__sec-name">Session</p>
                <p className="dash-card__sec-desc">HttpOnly secure cookies</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="dash-card">
          <h3 className="dash-card__title">Platform Info</h3>
          <div className="dash-card__stats">
            <div className="dash-card__stat">
              <span className="dash-card__stat-value">JWT</span>
              <span className="dash-card__stat-label">Auth Method</span>
            </div>
            <div className="dash-card__stat">
              <span className="dash-card__stat-value">AES</span>
              <span className="dash-card__stat-label">Encryption</span>
            </div>
            <div className="dash-card__stat">
              <span className="dash-card__stat-value">REST</span>
              <span className="dash-card__stat-label">API Type</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
