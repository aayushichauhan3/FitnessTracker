import React, { useState } from 'react';

interface ActivityFormProps {
    onSubmit: (activityData: Record<string, unknown>) => Promise<void>;
}

const ActivityForm: React.FC<ActivityFormProps> = ({ onSubmit }) => {
    const [activityType, setActivityType] = useState('RUNNING');
    const [duration, setDuration] = useState('');
    const [caloriesBurned, setCaloriesBurned] = useState('');
    const [startTime, setStartTime] = useState('');
    const [additionalMetrics, setAdditionalMetrics] = useState({
        distance: '',
        averageSpeed: '',
        maxHeartRate: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await onSubmit({
                type: activityType,
                duration,
                caloriesBurned,
                startTime,
                additionalMetrics
            });
        } catch (err) {
            setError('Failed to log activity. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="activityType" className="block text-sm font-medium">Activity Type</label>
                <select
                    id="activityType"
                    value={activityType}
                    onChange={(e) => setActivityType(e.target.value)}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                >
                    <option value="RUNNING">Running</option>
                    <option value="CYCLING">Cycling</option>
                    <option value="SWIMMING">Swimming</option>
                </select>
            </div>
            <div>
                <label htmlFor="duration" className="block text-sm font-medium">Duration (minutes)</label>
                <input
                    type="number"
                    id="duration"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                    required
                />
            </div>
            <div>
                <label htmlFor="caloriesBurned" className="block text-sm font-medium">Calories Burned</label>
                <input
                    type="number"
                    id="caloriesBurned"
                    value={caloriesBurned}
                    onChange={(e) => setCaloriesBurned(e.target.value)}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                    required
                />
            </div>
            <div>
                <label htmlFor="startTime" className="block text-sm font-medium">Start Time</label>
                <input
                    type="datetime-local"
                    id="startTime"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                    required
                />
            </div>
            <div>
                <label className="block text-sm font-medium">Additional Metrics</label>
                <input
                    type="number"
                    placeholder="Distance (km)"
                    value={additionalMetrics.distance}
                    onChange={(e) => setAdditionalMetrics({ ...additionalMetrics, distance: e.target.value })}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                />
                <input
                    type="number"
                    placeholder="Average Speed (km/h)"
                    value={additionalMetrics.averageSpeed}
                    onChange={(e) => setAdditionalMetrics({ ...additionalMetrics, averageSpeed: e.target.value })}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                />
                <input
                    type="number"
                    placeholder="Max Heart Rate"
                    value={additionalMetrics.maxHeartRate}
                    onChange={(e) => setAdditionalMetrics({ ...additionalMetrics, maxHeartRate: e.target.value })}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                />
            </div>
            {loading && <div className="text-green-500">Logging activity...</div>}
            {error && <div className="text-red-500">{error}</div>}
            <button type="submit" className="w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600">Log Activity</button>
        </form>
    );
};

export default ActivityForm;