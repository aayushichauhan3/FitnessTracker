import axios from 'axios';

const API_URL = 'http://localhost:8080/api/recommendations/user';

export const fetchRecommendations = async (userId: string, token: string) => {
    try {
        const response = await axios.get(`${API_URL}/${userId}`, {
            headers: {
                Authorization: `Bearer ${token}`,
                'X-User-ID': userId,
            },
        });
        return response.data;
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        throw new Error('Error fetching recommendations: ' + errorMessage);
    }
};