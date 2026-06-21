import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { logout } from '../keycloak';

const Navbar: React.FC = () => {
    const location = useLocation();

    const linkStyle = (path: string): React.CSSProperties => ({
        color: location.pathname === path ? '#ffffff' : '#94a3b8',
        textDecoration: 'none',
        fontSize: '14px',
        fontWeight: location.pathname === path ? '600' : '400',
        padding: '6px 12px',
        borderRadius: '6px',
        background: location.pathname === path ? '#1e40af' : 'transparent',
        transition: 'all 0.15s',
    });

    return (
        <nav style={{
            background: '#0f172a',
            borderBottom: '1px solid #1e293b',
            padding: '12px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'sticky',
            top: 0,
            zIndex: 100,
        }}>
            <Link to="/" style={{ textDecoration: 'none' }}>
                <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#f1f5f9' }}>
                    💪 Fitness Tracker
                </span>
            </Link>

            <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                <Link to="/" style={linkStyle('/')}>Dashboard</Link>
                <Link to="/activities" style={linkStyle('/activities')}>Activities</Link>
                <Link to="/log-activity" style={linkStyle('/log-activity')}>Log Activity</Link>
                <Link to="/recommendations" style={linkStyle('/recommendations')}>Recommendations</Link>
                <button
                    onClick={logout}
                    style={{
                        marginLeft: '12px',
                        padding: '7px 16px',
                        borderRadius: '8px',
                        border: 'none',
                        background: '#dc2626',
                        color: '#fff',
                        fontSize: '14px',
                        fontWeight: '600',
                        cursor: 'pointer',
                    }}
                >
                    Logout
                </button>
            </div>
        </nav>
    );
};

export default Navbar;