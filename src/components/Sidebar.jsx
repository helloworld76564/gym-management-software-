import React from 'react';

const Sidebar = () => {
    return (
        <aside className="sidebar">
            <div className="logo">
                <i className="fas fa-bolt"></i>
                <span>IRON<span>PULSE</span></span>
            </div>
            <nav>
                <button className="nav-item active"><i className="fas fa-users"></i> Members</button>
                <button className="nav-item"><i className="fas fa-cog"></i> Settings</button>
            </nav>
            <div className="sidebar-footer">
                <div className="user-profile">
                    <img src="https://ui-avatars.com/api/?name=Admin&background=6366f1&color=fff" alt="Admin" />
                    <div className="user-info">
                        <span className="user-name">Admin User</span>
                        <span className="user-role">Super Admin</span>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
