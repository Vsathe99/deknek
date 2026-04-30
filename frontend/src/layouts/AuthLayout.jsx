import { Outlet, Link } from 'react-router';
import './AuthLayout.css';

export default function AuthLayout() {
  return (
    <div className="auth-layout">
      {/* Animated background */}
      <div className="auth-layout__bg">
        <div className="auth-layout__orb auth-layout__orb--1" />
        <div className="auth-layout__orb auth-layout__orb--2" />
        <div className="auth-layout__orb auth-layout__orb--3" />
      </div>

      <div className="auth-layout__container">
        <Link to="/" className="auth-layout__brand">
          <div className="auth-layout__logo">D</div>
          <span className="auth-layout__brand-name">Deknek</span>
        </Link>
        <div className="auth-layout__card animate-slide-up">
          <Outlet />
        </div>
        <p className="auth-layout__footer">
          &copy; {new Date().getFullYear()} Deknek. All rights reserved.
        </p>
      </div>
    </div>
  );
}
