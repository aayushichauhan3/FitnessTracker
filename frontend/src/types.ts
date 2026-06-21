// This file defines TypeScript types and interfaces used throughout the application.

export interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
}

export interface Activity {
    id: string;
    type: 'RUNNING' | 'CYCLING' | 'SWIMMING';
    duration: number; // in minutes
    caloriesBurned: number;
    startTime: string; // ISO 8601 format
    additionalMetrics?: {
        distance?: number; // in kilometers
        averageSpeed?: number; // in km/h
        maxHeartRate?: number; // in bpm
    };
}

export interface Recommendation {
    id: string;
    message: string;
    activityType: 'RUNNING' | 'CYCLING' | 'SWIMMING';
}