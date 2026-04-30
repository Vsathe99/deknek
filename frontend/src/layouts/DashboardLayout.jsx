import { Outlet, Link, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import './DashboardLayout.css';

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="dash-layout">
      <header className="dash-header">
        <div className="dash-header__inner">
          <Link to="/dashboard" className="dash-header__brand">
            <div className="dash-header__logo">D</div>
            <span className="dash-header__name">Deknek</span>
          </Link>
          <div className="dash-header__right">
            <div className="dash-header__user">
              <div className="dash-header__avatar">
                {(user?.name?.[0] || user?.email?.[0] || 'U').toUpperCase()}
              </div>
              <span className="dash-header__email">{user?.email}</span>
            </div>
            <button className="dash-header__logout" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </header>
      <main className="dash-main">
        <Outlet />
      </main>
    </div>
  );
}
