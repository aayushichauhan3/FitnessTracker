import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { keycloak } from '../keycloak';
import { getActivityById } from '../api/activities';
import LoadingSpinner from '../components/LoadingSpinner';

const ActivityDetail: React.FC = () => {
    const { activityId } = useParams<{ activityId: string }>();
    const [activity, setActivity] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchActivity = async () => {
            try {
                const userId = keycloak.subject || '';
                const data = await getActivityById(activityId!, userId, keycloak);
                if (!data) {
                    setError('Activity not found');
                } else {
                    setActivity(data);
                }
            } catch (err) {
                setError('Failed to fetch activity details');
            } finally {
                setLoading(false);
            }
        };

        if (keycloak.authenticated) {
            fetchActivity();
        } else {
            setLoading(false);
        }
    }, [activityId]);

    if (loading) return <LoadingSpinner />;
    if (error) return <div className="text-red-500">{error}</div>;

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Activity Detail</h1>
            {activity && (
                <div className="bg-white shadow-md rounded-lg p-4">
                    <h2 className="text-xl font-semibold">{activity.type}</h2>
                    <p><strong>Duration:</strong> {activity.duration} minutes</p>
                    <p><strong>Calories Burned:</strong> {activity.caloriesBurned}</p>
                    <p><strong>Start Time:</strong> {new Date(activity.startTime).toLocaleString()}</p>
                    {activity.additionalMetrics && (
                        <div>
                            <h3 className="font-semibold">Additional Metrics</h3>
                            <p><strong>Distance:</strong> {activity.additionalMetrics.distance} km</p>
                            <p><strong>Average Speed:</strong> {activity.additionalMetrics.averageSpeed} km/h</p>
                            <p><strong>Max Heart Rate:</strong> {activity.additionalMetrics.maxHeartRate} bpm</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ActivityDetail;