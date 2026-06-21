import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { keycloak } from './keycloak';
import './styles/index.css';
import axios from 'axios';

keycloak.init({
  onLoad: 'login-required',
  checkLoginIframe: false,
  pkceMethod: 'S256',
}).then(async (authenticated) => {
  if (!authenticated) {
    keycloak.login();
    return;
  }

  // Auto-register user on every login (safe — returns existing user if already registered)
  try {
    await axios.post('/api/users/register', {
      keycloakId: keycloak.subject,
      email: keycloak.tokenParsed?.email,
      firstName: keycloak.tokenParsed?.given_name,
      lastName: keycloak.tokenParsed?.family_name,
      password: 'keycloak-managed',
    }, {
      headers: {
        Authorization: `Bearer ${keycloak.token}`,
      }
    });
  } catch (e: any) {
    // 409 = already exists, that's fine. Anything else log it.
    if (e?.response?.status !== 409) {
      console.warn('User registration failed:', e?.response?.data ?? e.message);
    }
  }

  ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  );
});