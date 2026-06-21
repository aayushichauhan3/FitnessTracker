import React, { useEffect, useState } from 'react';
import { keycloak } from '../keycloak';
import { getActivities } from '../api/activities';
import LoadingSpinner from '../components/LoadingSpinner';

const typeColors: Record<string, string> = {
    RUNNING: '#f97316',
    CYCLING: '#3b82f6',
    SWIMMING: '#06b6d4',
};

const Dashboard: React.FC = () => {
    const [activities, setActivities] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchActivities = async () => {
            try {
                const userId = keycloak.subject || '';
                const response = await getActivities(userId, keycloak);
                setActivities(response);
            } catch (error) {
                console.error('Error fetching activities:', error);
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

    const totalCalories = activities.reduce((sum, a) => sum + (a.caloriesBurned || 0), 0);
    const totalDuration = activities.reduce((sum, a) => sum + (a.duration || 0), 0);
    const recent = activities.slice(0, 6);

    return (
        <div style={{ padding: '24px', minHeight: '100vh', background: '#0f172a', color: '#f1f5f9' }}>
            <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

                {/* Header */}
                <div style={{ marginBottom: '32px' }}>
                    <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '4px' }}>
                        Welcome back, {keycloak.tokenParsed?.given_name || 'Athlete'} 👋
                    </h1>
                    <p style={{ color: '#64748b' }}>Here's your fitness summary</p>
                </div>

                {/* Stats Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px' }}>
                    {[
                        { label: 'Total Activities', value: activities.length, icon: '🏅', color: '#3b82f6' },
                        { label: 'Calories Burned', value: `${totalCalories} kcal`, icon: '🔥', color: '#f97316' },
                        { label: 'Total Duration', value: `${totalDuration} mins`, icon: '⏱️', color: '#22c55e' },
                    ].map(stat => (
                        <div key={stat.label} style={{
                            background: 'linear-gradient(135deg, #1e293b, #0f172a)',
                            border: `1px solid ${stat.color}30`,
                            borderTop: `3px solid ${stat.color}`,
                            borderRadius: '12px',
                            padding: '20px',
                        }}>
                            <div style={{ fontSize: '28px', marginBottom: '8px' }}>{stat.icon}</div>
                            <div style={{ fontSize: '24px', fontWeight: 'bold', color: stat.color }}>{stat.value}</div>
                            <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Recent Activities */}
                <div>
                    <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px' }}>Recent Activities</h2>
                    {recent.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '48px', color: '#475569', background: '#1e293b', borderRadius: '12px' }}>
                            <div style={{ fontSize: '48px', marginBottom: '12px' }}>🏃</div>
                            <p>No activities yet. <a href="/log-activity" style={{ color: '#3b82f6' }}>Log your first one!</a></p>
                        </div>
                    ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
                            {recent.map(activity => {
                                const color = typeColors[activity.type] || '#8b5cf6';
                                return (
                                    <div key={activity.id} style={{
                                        background: 'linear-gradient(135deg, #1e293b, #0f172a)',
                                        border: `1px solid ${color}40`,
                                        borderLeft: `4px solid ${color}`,
                                        borderRadius: '12px',
                                        padding: '16px',
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                            <span style={{ fontWeight: 'bold', color }}>{activity.type}</span>
                                            <span style={{ fontSize: '12px', color: '#64748b' }}>
                                                {new Date(activity.startTime).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <div style={{ display: 'flex', gap: '16px' }}>
                                            <span style={{ fontSize: '13px', color: '#94a3b8' }}>⏱ {activity.duration} mins</span>
                                            <span style={{ fontSize: '13px', color: '#f97316' }}>🔥 {activity.caloriesBurned} kcal</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;