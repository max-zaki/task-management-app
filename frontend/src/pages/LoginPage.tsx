import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import LoginButton from '../components/auth/LoginButton';

const LoginPage: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth0();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, isLoading, navigate]);

  return (
    <div className="login-page">
      <div className="login-card">
        <h1 className="login-title">TaskFlow</h1>
        <p className="login-subtitle">Manage your tasks, stay on track.</p>
        <div className="login-features">
          <div className="feature">Create and organize tasks</div>
          <div className="feature">Track status and priority</div>
          <div className="feature">Set due dates and stay on schedule</div>
        </div>
        <LoginButton />
        <p className="login-note">
          Secure authentication powered by Auth0.
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
