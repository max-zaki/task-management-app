import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import LogoutButton from '../auth/LogoutButton';

const Header: React.FC = () => {
  const { user } = useAuth0();
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="header-brand">
        <Link to="/" className="brand-link">
          TaskFlow
        </Link>
      </div>
      <nav className="header-nav">
        <button className="btn btn-primary btn-sm" onClick={() => navigate('/tasks/new')}>
          + New Task
        </button>
        {user && (
          <div className="user-info">
            {user.picture && (
              <img src={user.picture} alt={user.name ?? 'User'} className="user-avatar" />
            )}
            <span className="user-name">{user.name ?? user.email}</span>
          </div>
        )}
        <LogoutButton />
      </nav>
    </header>
  );
};

export default Header;
