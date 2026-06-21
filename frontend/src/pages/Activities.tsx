import React, { useEffect, useState } from 'react';
import { keycloak } from '../keycloak';
import { getActivities } from '../api/activities';
import ActivityCard from '../components/ActivityCard';
import LoadingSpinner from '../components/LoadingSpinner';

interface Activity {
    id: string;
    type: string;
    duration: number;
    caloriesBurned: number;
    startTime: string;
    additionalMetrics: {
        distance?: number;
        averageSpeed?: number;
        maxHeartRate?: number;
    };
}

const Activities = () => {
    const [activities, setActivities] = useState<Activity[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchActivities = async () => {
            try {
                const userId = keycloak.subject || '';
                const response = await getActivities(userId, keycloak);
                setActivities(response);
            } catch (err) {
                setError('Failed to fetch activities');
            } finally {
                setLoading(false);
            }
        };

        if (keycloak.authenticated) {
            fetchActivities();
        } else {
            setLoading(false);
        }
    }, []);

    if (loading) return <LoadingSpinner />;

    return (
        <div style={{ padding: '24px', minHeight: '100vh', background: '#0f172a', color: '#f1f5f9' }}>
            <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '8px' }}>Your Activities</h1>
                <p style={{ color: '#64748b', marginBottom: '24px' }}>{activities.length} activities logged</p>

                {error && (
                    <div style={{ background: '#450a0a', border: '1px solid #ef4444', borderRadius: '8px', padding: '12px', color: '#fca5a5', marginBottom: '16px' }}>
                        {error}
                    </div>
                )}

                {activities.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '60px', color: '#475569' }}>
                        <div style={{ fontSize: '48px', marginBottom: '16px' }}>🏃</div>
                        <p style={{ fontSize: '18px' }}>No activities yet. Start logging!</p>
                    </div>
                ) : (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                        gap: '16px',
                        overflowY: 'auto',
                    }}>
                        {activities.map(activity => (
                            <ActivityCard key={activity.id} activity={activity} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Activities;