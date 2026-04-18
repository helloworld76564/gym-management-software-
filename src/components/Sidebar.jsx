import React from 'react';

const Sidebar = ({ onLogout }) => {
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
                <div className="user-profile" style={{justifyContent: 'space-between', width: '100%', display: 'flex', alignItems: 'center'}}>
                    <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                        <img src={`${import.meta.env.VITE_AVATAR_API_URL}?name=Admin&background=6366f1&color=fff`} alt="Admin" style={{width: '40px', height: '40px', borderRadius: '50%'}} />
                        <div className="user-info">
                            <span className="user-name">Admin User</span>
                            <span className="user-role">Super Admin</span>
                        </div>
                    </div>
                    
                    {onLogout && (
                        <button 
                            onClick={onLogout} 
                            title="Logout" 
                            style={{
                                background: 'none', 
                                border: 'none', 
                                color: 'var(--text-dim)', 
                                cursor: 'pointer', 
                                fontSize: '1.2rem', 
                                padding: '0.5rem',
                                transition: 'color 0.2s',
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--danger)'}
                            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-dim)'}
                        >
                            <i className="fas fa-sign-out-alt"></i>
                        </button>
                    )}
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
