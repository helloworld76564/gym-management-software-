import React from 'react';

const StatGrid = ({ members }) => {
    const total = members.length;
    const active = members.filter(m => m.status === 'active').length;
    const Inactive = members.filter(m => m.status === 'Inactive').length;

    return (
        <section className="stats-grid">
            <div className="stat-card">
                <div className="stat-icon"><i className="fas fa-user-friends"></i></div>
                <div className="stat-info">
                    <span className="stat-label">Total Users</span>
                    <h3>{total}</h3>
                </div>
            </div>
            <div className="stat-card">
                <div className="stat-icon icon-success"><i className="fas fa-check-circle"></i></div>
                <div className="stat-info">
                    <span className="stat-label">Active Memberships</span>
                    <h3>{active}</h3>
                </div>
            </div>
            <div className="stat-card">
                <div className="stat-icon icon-warning"><i className="fas fa-clock"></i></div>
                <div className="stat-info">
                    <span className="stat-label">Inactive Memberships</span>
                    <h3>{Inactive}</h3>
                </div>
            </div>
        </section>
    );
};

export default StatGrid;
