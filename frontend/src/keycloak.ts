import Keycloak from 'keycloak-js';

const keycloak = new Keycloak({
  url: 'http://localhost:8180',
  realm: 'fitness-app',
  clientId: 'fitness-app-client',
});

export const login = () => keycloak.login({ redirectUri: 'http://localhost:5173/' });

// Fix: pass idToken so Keycloak 19+ doesn't return 400 Bad Request on logout
export const logout = () => keycloak.logout({
  redirectUri: 'http://localhost:5173/',
});

export const getToken = () => keycloak.token;
export const getUserId = () => keycloak.tokenParsed?.sub;
export { keycloak };