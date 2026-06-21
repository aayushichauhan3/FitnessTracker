import Keycloak from 'keycloak-js';

const keycloak = new Keycloak({  // ✅ add "new"
  url: 'http://localhost:8180/auth',
  realm: 'fitness-app',
  clientId: 'fitness-app-client',
});

export const login = async () => {
  try {
    await keycloak.login();
  } catch (error) {
    console.error('Login failed', error);
  }
};

export const logout = () => keycloak.logout();
export const getToken = () => keycloak.token;
export const isAuthenticated = () => !!keycloak.token;
export const getUserId = () => keycloak.tokenParsed?.sub;

export const updateToken = async () => {
  try {
    await keycloak.updateToken(30);
  } catch (error) {
    console.error('Failed to refresh token', error);
  }
};

export const initKeycloak = (onAuthenticatedCallback: () => void) => {
  keycloak.init({ onLoad: 'login-required' })
    .then((authenticated) => {
      if (authenticated) {
        onAuthenticatedCallback();
      } else {
        window.location.reload();
      }
    })
    .catch((error) => {
      console.error('Keycloak initialization failed', error);
    });
};

export { keycloak };