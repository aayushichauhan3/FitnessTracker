import React, { useEffect, useState } from 'react';
import { keycloak } from '../keycloak';
import { fetchRecommendations } from '../api/recommendations';
import LoadingSpinner from '../components/LoadingSpinner';

const Recommendations: React.FC = () => {
    const [recommendations, setRecommendations] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // refresh token first
                await keycloak.updateToken(30);

                const userId = keycloak.subject || '';
                const response = await fetchRecommendations(userId, keycloak.token || '');
                // response is already the data (not response.data)
                const data = Array.isArray(response) ? response : [];
                setRecommendations(data);
            } catch (err) {
                setError('Failed to fetch recommendations');
            } finally {
                setLoading(false);
            }
        };

        if (keycloak.authenticated) {
            fetchData();
        } else {
            setLoading(false);
        }
    }, []);

    if (loading) return <LoadingSpinner />;
    if (error) return <div className="text-red-500">{error}</div>;

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">AI Recommendations</h1>

            {recommendations.length === 0 ? (
                <p className="text-gray-500">No recommendations available yet.</p>
            ) : (
                <ul className="space-y-4">
                    {recommendations.map((rec, index) => (
                        <li key={index} className="p-4 border rounded shadow">
                            <h2 className="font-semibold">
                                {rec.activityType} - {new Date(rec.createdAt).toLocaleDateString()}
                            </h2>
                            <p className="mt-2">{rec.recommendation}</p>

                            {rec.improvements?.length > 0 && (
                                <div className="mt-2">
                                    <strong>Improvements:</strong>
                                    <ul className="list-disc ml-4">
                                        {rec.improvements.map((item: string, i: number) => (
                                            <li key={i}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {rec.suggestions?.length > 0 && (
                                <div className="mt-2">
                                    <strong>Suggestions:</strong>
                                    <ul className="list-disc ml-4">
                                        {rec.suggestions.map((item: string, i: number) => (
                                            <li key={i}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {rec.safety?.length > 0 && (
                                <div className="mt-2">
                                    <strong>Safety:</strong>
                                    <ul className="list-disc ml-4">
                                        {rec.safety.map((item: string, i: number) => (
                                            <li key={i}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Recommendations;