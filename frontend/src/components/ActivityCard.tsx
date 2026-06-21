import React from 'react';

interface ActivityCardProps {
    activity: {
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
    };
}

const typeColors: Record<string, string> = {
    RUNNING: '#f97316',
    CYCLING: '#3b82f6',
    SWIMMING: '#06b6d4',
};

const ActivityCard: React.FC<ActivityCardProps> = ({ activity }) => {
    const color = typeColors[activity.type] || '#8b5cf6';
    return (
        <div style={{
            background: 'linear-gradient(135deg, #1e293b, #0f172a)',
            border: `1px solid ${color}40`,
            borderLeft: `4px solid ${color}`,
            borderRadius: '12px',
            padding: '16px',
            color: '#f1f5f9',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 'bold', color }}>{activity.type}</h3>
                <span style={{ fontSize: '12px', color: '#94a3b8' }}>{new Date(activity.startTime).toLocaleDateString()}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <div style={{ background: '#1e293b', borderRadius: '8px', padding: '8px', textAlign: 'center' }}>
                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#f1f5f9' }}>{activity.duration}</div>
                    <div style={{ fontSize: '11px', color: '#64748b' }}>minutes</div>
                </div>
                <div style={{ background: '#1e293b', borderRadius: '8px', padding: '8px', textAlign: 'center' }}>
                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#f97316' }}>{activity.caloriesBurned}</div>
                    <div style={{ fontSize: '11px', color: '#64748b' }}>kcal</div>
                </div>
            </div>
            {activity.additionalMetrics && (activity.additionalMetrics.distance || activity.additionalMetrics.averageSpeed || activity.additionalMetrics.maxHeartRate) && (
                <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #1e293b', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    {activity.additionalMetrics.distance && (
                        <span style={{ fontSize: '12px', color: '#94a3b8' }}>📍 {activity.additionalMetrics.distance} km</span>
                    )}
                    {activity.additionalMetrics.averageSpeed && (
                        <span style={{ fontSize: '12px', color: '#94a3b8' }}>⚡ {activity.additionalMetrics.averageSpeed} km/h</span>
                    )}
                    {activity.additionalMetrics.maxHeartRate && (
                        <span style={{ fontSize: '12px', color: '#94a3b8' }}>❤️ {activity.additionalMetrics.maxHeartRate} bpm</span>
                    )}
                </div>
            )}
        </div>
    );
};

export default ActivityCard;