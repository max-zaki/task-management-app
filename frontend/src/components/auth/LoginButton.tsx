import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';

const LoginButton: React.FC = () => {
  const { loginWithRedirect } = useAuth0();

  return (
    <button
      className="btn btn-primary"
      onClick={() =>
        loginWithRedirect({
          authorizationParams: {
            audience: import.meta.env.VITE_AUTH0_AUDIENCE as string,
          },
        })
      }
    >
      Log In
    </button>
  );
};

export default LoginButton;
