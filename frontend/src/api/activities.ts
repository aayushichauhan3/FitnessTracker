import axios from 'axios';
import Keycloak from 'keycloak-js';

const API_URL = 'http://localhost:8080/api/activities';

const getAuthHeaders = async (userId: string, keycloak: Keycloak) => {
    // Refresh token if it expires within 30 seconds
    await keycloak.updateToken(30).catch(() => {
        keycloak.login(); // force re-login if refresh fails
    });
    return {
        'X-User-ID': userId,
        'Authorization': `Bearer ${keycloak.token}`,
    };
};

const getActivities = async (userId: string, keycloak: Keycloak) => {
    await keycloak.updateToken(30);
    const response = await axios.get(API_URL, {
        headers: {
            'X-User-ID': userId,
            'Authorization': `Bearer ${keycloak.token}`,
        },
        params: { size: 1000 },
    });
    return response.data.content ?? response.data;
};

const getActivityById = async (activityId: string, userId: string, keycloak: Keycloak) => {
    await keycloak.updateToken(30);
    const response = await axios.get(`${API_URL}/${activityId}`, {
        headers: {
            'X-User-ID': userId,
            'Authorization': `Bearer ${keycloak.token}`,
        }
    });
    return response.data;
};

const logActivity = async (activityData: Record<string, unknown>, userId: string, keycloak: Keycloak) => {
    const headers = await getAuthHeaders(userId, keycloak);
    const response = await axios.post(API_URL, activityData, { headers });
    return response.data;
};

export { getActivities, getActivityById, logActivity };