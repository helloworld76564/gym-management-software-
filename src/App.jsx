import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import StatGrid from './components/StatGrid';
import MemberModal from './components/MemberModal';
import Login from './components/Login';
import { supabase } from './supabaseclient';
import './index.css';

const App = () => {
    const [session, setSession] = useState(null);
    const [loadingAuth, setLoadingAuth] = useState(true);
    
    const [members, setMembers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingMember, setEditingMember] = useState(null);

    useEffect(() => {
        // Check active session on initial load
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            setLoadingAuth(false);
        });

        // Listen for auth changes (login, logout, etc)
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
        });

        return () => subscription.unsubscribe();
    }, []);

    const fetchMembers = async () => {
        const { data, error } = await supabase
            .from('members')
            .select('*')
            .order('created_at', { ascending: false });
            
        if (error) {
            console.error('Error fetching members:', error);
        } else {
            setMembers(data || []);
        }
    };

    // Keep data fresh whenever the session exists
    useEffect(() => {
        if (session) {
            fetchMembers();
        }
    }, [session]);

    const handleSaveMember = async (formData) => {
        if (editingMember) {
            // Update
            const { error } = await supabase
                .from('members')
                .update({
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    plan_name: formData.plan_name,
                    start_date: formData.start_date,
                    end_date: formData.end_date,
                    last_payment_date: formData.last_payment_date,
                    next_due_date: formData.next_due_date,
                    status: formData.status
                })
                .eq('id', editingMember.id);
                
            if (error) {
                alert('Error updating member: ' + error.message);
            } else {
                fetchMembers();
            }
        } else {
            // Insert
            const { error } = await supabase
                .from('members')
                .insert([{
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    plan_name: formData.plan_name,
                    start_date: formData.start_date,
                    end_date: formData.end_date,
                    last_payment_date: formData.last_payment_date,
                    next_due_date: formData.next_due_date,
                    status: formData.status
                }]);
                
            if (error) {
                alert('Error adding member: ' + error.message);
            } else {
                fetchMembers();
            }
        }
        setIsModalOpen(false);
        setEditingMember(null);
    };

    const handleDeleteMember = async (id) => {
        if (window.confirm('Are you sure you want to remove this member?')) {
            const { error } = await supabase
                .from('members')
                .delete()
                .eq('id', id);
                
            if (error) {
                alert('Error deleting member: ' + error.message);
            } else {
                fetchMembers();
            }
        }
    };

    const handleEditMember = (member) => {
        setEditingMember(member);
        setIsModalOpen(true);
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
    };

    const filteredMembers = members.filter(m => {
        const matchesSearch = m.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              m.phone?.includes(searchTerm) ||
                              m.email?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || m.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    if (loadingAuth) {
        return (
            <div style={{display: 'flex', height: '100vh', justifyContent: 'center', alignItems: 'center', backgroundColor: 'var(--bg-dark)', color: 'var(--primary)'}}>
                <h2><i className="fas fa-spinner fa-spin"></i> Loading...</h2>
            </div>
        );
    }

    if (!session) {
        return <Login />;
    }

    return (
        <div className="app-container">
            <Sidebar onLogout={handleLogout} />
            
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
                                                <img src={`${import.meta.env.VITE_AVATAR_API_URL}?name=${encodeURIComponent(member.name)}&background=1f1f23&color=6366f1`} alt={member.name} />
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
                                                <div className="user-role" style={{marginTop: '4px'}}>
                                                    User ID: #{member.id.substring(0, 8)} 
                                                </div>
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
                            <i className="fas fa-users" style={{fontSize: '3rem', opacity: 0.2, marginBottom: '1rem', display: 'block'}}></i>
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
