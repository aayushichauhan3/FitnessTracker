import React from 'react';
import { keycloak } from '../keycloak';

const Login: React.FC = () => {
  const handleLogin = () => {
    keycloak.login({ redirectUri: 'http://localhost:5173/' });
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-900">
      <div className="bg-white p-8 rounded-lg shadow-md text-center w-80">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Fitness Tracker</h1>
        <p className="text-gray-600 mb-6">Sign in to track your fitness journey</p>
        <button
          onClick={handleLogin}
          className="w-full bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 font-semibold"
        >
          Login with Keycloak
        </button>
      </div>
    </div>
  );
};

export default Login;