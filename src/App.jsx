import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import StatGrid from './components/StatGrid';
import MemberModal from './components/MemberModal';
import './index.css';

const App = () => {
    // Initial State with expanded fields
    const [members, setMembers] = useState(() => {
        const saved = localStorage.getItem('gymMembers');
        
        return saved ? JSON.parse(saved) : [
            { 
                id: 1, 
                name: 'Alex Rivera', 
                phone: '555-0123', 
                email: 'alex@example.com',
                plan_name: 'Quarterly', 
                start_date: '2024-01-15', 
                end_date: '2024-04-15', 
                last_payment_date: '2024-01-15', 
                next_due_date: '2024-04-15', 
                status: 'active' 
            },
            { 
                id: 2, 
                name: 'Sarah Chen', 
                phone: '555-0124', 
                email: 'sarah@example.com',
                plan_name: 'Monthly', 
                start_date: '2024-02-10', 
                end_date: '2024-03-10', 
                last_payment_date: '2024-02-10', 
                next_due_date: '2024-03-10', 
                status: 'Inactive' 
            }
        ];
    });

    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingMember, setEditingMember] = useState(null);

    useEffect(() => {
        localStorage.setItem('gymMembers', JSON.stringify(members));
    }, [members]);

    const handleSaveMember = (formData) => {
        if (editingMember) {
            setMembers(members.map(m => m.id === editingMember.id ? { ...formData, id: editingMember.id } : m));
        } else {
            const newMember = { ...formData, id: Date.now() };
            setMembers([newMember, ...members]);
        }
        setIsModalOpen(false);
        setEditingMember(null);
    };

    const handleDeleteMember = (id) => {
        if (window.confirm('Are you sure you want to remove this member?')) {
            setMembers(members.filter(m => m.id !== id));
        }
    };

    const handleEditMember = (member) => {
        setEditingMember(member);
        setIsModalOpen(true);
    };

    const filteredMembers = members.filter(m => {
        const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              m.phone?.includes(searchTerm) ||
                              m.email?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || m.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="app-container">
            <Sidebar />
            
            <main className="main-content">
                <header className="top-bar">
                    <div className="search-container">
                        <i className="fas fa-search"></i>
                        <input 
                            type="text" 
                            placeholder="Search name, phone or email..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="header-actions">
                        <button className="btn btn-primary" onClick={() => { setEditingMember(null); setIsModalOpen(true); }}>
                            <i className="fas fa-plus"></i> Add New Member
                        </button>
                    </div>
                </header>

                <StatGrid members={members} />

                <div className="table-container fade-in">
                    <div className="table-header">
                        <h2>Gym Member Directory</h2>
                        <div className="filter-group">
                            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                                <option value="all">All Status</option>
                                <option value="active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>
                    </div>
                    
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>User Info</th>
                                    <th>Membership</th>
                                    <th>Period</th>
                                    <th>Payments</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredMembers.map((member, index) => (
                                    <tr key={member.id} className="fade-in">
                                        <td>
                                            <span className="user-role" style={{fontWeight: '700', color: 'var(--text-dim)'}}>
                                                {index + 1}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="user-profile">
                                                <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=1f1f23&color=6366f1`} alt={member.name} />
                                                <div className="user-info">
                                                    <span className="user-name">{member.name}</span>
                                                    <span className="user-role">{member.email}</span>
                                                    <span className="user-role">{member.phone}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="membership-info">
                                                <span className="plan-tag">{member.plan_name}</span>
                                                <div className="user-role" style={{marginTop: '4px'}}>User ID: #{member.id}</div>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="user-role">From: {member.start_date}</div>
                                            <div className="user-role">To: {member.end_date}</div>
                                        </td>
                                        <td>
                                            <div style={{fontWeight: '600', color: 'var(--primary)'}}>Next: {member.next_due_date}</div>
                                            <div className="user-role">Last: {member.last_payment_date}</div>
                                        </td>
                                        <td><span className={`status status-${member.status}`}>{member.status}</span></td>
                                        <td>
                                            <div style={{display: 'flex', gap: '4px'}}>
                                                <button className="action-btn edit-btn" title="Edit Record" onClick={() => handleEditMember(member)}><i className="fas fa-edit"></i></button>
                                                <button className="action-btn delete-btn" title="Delete Record" onClick={() => handleDeleteMember(member.id)}><i className="fas fa-trash"></i></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {filteredMembers.length === 0 && (
                        <div className="no-results">
                            <i className="fas fa-search"></i>
                            <p>No members found.</p>
                        </div>
                    )}
                </div>
            </main>

            <MemberModal 
                isOpen={isModalOpen} 
                onClose={() => { setIsModalOpen(false); setEditingMember(null); }}
                onSave={handleSaveMember}
                editingMember={editingMember}
            />
        </div>
    );
};

export default App;
