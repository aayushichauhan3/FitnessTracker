import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { keycloak } from '../keycloak';
import LoadingSpinner from '../components/LoadingSpinner';
import { logActivity } from '../api/activities';

const ACTIVITY_TYPES = [
    'RUNNING', 'CYCLING', 'SWIMMING', 'WALKING',
    'YOGA', 'WEIGHT_TRAINING', 'CARDIO',
    'HIIT', 'STRETCHING', 'OTHER'
];

const ACTIVITY_LABELS: Record<string, string> = {
    RUNNING: '🏃 Running',
    CYCLING: '🚴 Cycling',
    SWIMMING: '🏊 Swimming',
    WALKING: '🚶 Walking',
    YOGA: '🧘 Yoga',
    WEIGHT_TRAINING: '🏋️ Weights',
    CARDIO: '❤️ Cardio',
    HIIT: '⚡ HIIT',
    STRETCHING: '🤸 Stretching',
    OTHER: '🏅 Other',
};

const LogActivity = () => {
    const [activityType, setActivityType] = useState('RUNNING');
    const [duration, setDuration] = useState('');
    const [caloriesBurned, setCaloriesBurned] = useState('');
    const [startTime, setStartTime] = useState('');
    const [distance, setDistance] = useState('');
    const [avgSpeed, setAvgSpeed] = useState('');
    const [maxHeartRate, setMaxHeartRate] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const inputStyle: React.CSSProperties = {
        width: '100%', padding: '10px 12px', borderRadius: '8px',
        border: '1px solid #334155', background: '#1e293b',
        color: '#f1f5f9', fontSize: '14px', outline: 'none', boxSizing: 'border-box',
    };
    const labelStyle: React.CSSProperties = {
        display: 'block', fontSize: '13px', color: '#94a3b8', marginBottom: '6px', fontWeight: '500',
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            if (!keycloak?.token) {
                setError('Authentication token not found. Please log in again.');
                return;
            }
            const userId = keycloak.subject || '';
            await logActivity({
                userId: keycloak.subject,
                type: activityType,
                duration: Number(duration),
                caloriesBurned: Number(caloriesBurned),
                startTime,
                additionalMetrics: {
                    distance: distance ? Number(distance) : undefined,
                    averageSpeed: avgSpeed ? Number(avgSpeed) : undefined,
                    maxHeartRate: maxHeartRate ? Number(maxHeartRate) : undefined,
                }
            }, userId, keycloak);
            navigate('/activities');
        } catch (err) {
            setError('Failed to log activity. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '24px', minHeight: '100vh', background: '#0f172a', color: '#f1f5f9' }}>
            <div style={{ maxWidth: '560px', margin: '0 auto' }}>
                <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '4px' }}>Log Activity</h1>
                <p style={{ color: '#64748b', marginBottom: '28px' }}>Record your workout details</p>

                {error && (
                    <div style={{ background: '#450a0a', border: '1px solid #ef4444', borderRadius: '8px', padding: '12px', color: '#fca5a5', marginBottom: '16px' }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {/* Activity Type */}
                    <div>
                        <label style={labelStyle}>Activity Type</label>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                            {ACTIVITY_TYPES.map(type => (
                                <button key={type} type="button" onClick={() => setActivityType(type)} style={{
                                    padding: '10px', borderRadius: '8px', border: '1px solid',
                                    borderColor: activityType === type ? '#3b82f6' : '#334155',
                                    background: activityType === type ? '#1d4ed8' : '#1e293b',
                                    color: '#f1f5f9', cursor: 'pointer', fontSize: '13px', fontWeight: '500',
                                }}>
                                    {ACTIVITY_LABELS[type]}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        <div>
                            <label style={labelStyle}>Duration (mins)</label>
                            <input type="number" value={duration} onChange={e => setDuration(e.target.value)} style={inputStyle} required placeholder="30" />
                        </div>
                        <div>
                            <label style={labelStyle}>Calories Burned</label>
                            <input type="number" value={caloriesBurned} onChange={e => setCaloriesBurned(e.target.value)} style={inputStyle} required placeholder="250" />
                        </div>
                    </div>

                    <div>
                        <label style={labelStyle}>Start Time</label>
                        <input type="datetime-local" value={startTime} onChange={e => setStartTime(e.target.value)} style={inputStyle} required />
                    </div>

                    <div style={{ background: '#1e293b', borderRadius: '10px', padding: '16px', border: '1px solid #334155' }}>
                        <p style={{ ...labelStyle, marginBottom: '12px', color: '#64748b', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Additional Metrics (optional)</p>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                            <div>
                                <label style={labelStyle}>Distance (km)</label>
                                <input type="number" value={distance} onChange={e => setDistance(e.target.value)} style={inputStyle} placeholder="5.0" />
                            </div>
                            <div>
                                <label style={labelStyle}>Avg Speed (km/h)</label>
                                <input type="number" value={avgSpeed} onChange={e => setAvgSpeed(e.target.value)} style={inputStyle} placeholder="12" />
                            </div>
                            <div>
                                <label style={labelStyle}>Max Heart Rate</label>
                                <input type="number" value={maxHeartRate} onChange={e => setMaxHeartRate(e.target.value)} style={inputStyle} placeholder="160" />
                            </div>
                        </div>
                    </div>

                    {loading && <LoadingSpinner />}

                    <button type="submit" disabled={loading} style={{
                        padding: '12px', borderRadius: '8px', border: 'none',
                        background: loading ? '#334155' : 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                        color: '#fff', fontSize: '15px', fontWeight: '600',
                        cursor: loading ? 'not-allowed' : 'pointer', marginTop: '4px',
                    }}>
                        {loading ? 'Logging...' : '✅ Log Activity'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LogActivity;