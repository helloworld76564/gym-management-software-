import React, { useState, useEffect } from 'react';

const MemberModal = ({ isOpen, onClose, onSave, editingMember }) => {
    const today = new Date().toISOString().split('T')[0];
    const initialFormState = {
        name: '',
        phone: '',
        email: '',
        plan_name: 'Monthly',
        start_date: today,
        end_date: '',
        last_payment_date: today,
        next_due_date: '',
        status: 'active'
    };

    const [formData, setFormData] = useState(initialFormState);

    // Auto-calculate End Date and Next Due Date
    useEffect(() => {
        if (!formData.start_date || !formData.plan_name) return;

        const start = new Date(formData.start_date);
        let monthsToAdd = 0;

        switch (formData.plan_name) {
            case 'Monthly': monthsToAdd = 1; break;
            case 'Quarterly': monthsToAdd = 3; break;
            case 'Half Yearly': monthsToAdd = 6; break;
            case 'Annually': monthsToAdd = 12; break;
            default: monthsToAdd = 1;
        }

        const end = new Date(start);
        end.setMonth(start.getMonth() + monthsToAdd);

        // Format back to YYYY-MM-DD
        const endDateStr = end.toISOString().split('T')[0];

        setFormData(prev => ({
            ...prev,
            end_date: endDateStr,
            next_due_date: endDateStr
        }));
    }, [formData.plan_name, formData.start_date]);

    useEffect(() => {
        if (editingMember) {
            setFormData(editingMember);
        } else {
            setFormData(initialFormState);
        }
    }, [editingMember, isOpen]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()} style={{maxWidth: '700px'}}>
                <div className="modal-header">
                    <h2>{editingMember ? 'Edit Member & Membership' : 'Registered New Member'}</h2>
                    <button className="close-modal" onClick={onClose}>&times;</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="form-section">
                        <label style={{color: 'var(--primary)', fontWeight: 'bold', marginBottom: '1rem', display: 'block'}}>User Information</label>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Full Name</label>
                                <input 
                                    type="text" 
                                    value={formData.name}
                                    onChange={e => setFormData({...formData, name: e.target.value})}
                                    required 
                                />
                            </div>
                            <div className="form-group">
                                <label>Email Address</label>
                                <input 
                                    type="email" 
                                    value={formData.email}
                                    onChange={e => setFormData({...formData, email: e.target.value})}
                                    required 
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Phone Number</label>
                            <input 
                                type="tel" 
                                value={formData.phone}
                                onChange={e => setFormData({...formData, phone: e.target.value})}
                                required 
                            />
                        </div>
                    </div>

                    <div className="form-section" style={{marginTop: '2rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem'}}>
                        <label style={{color: 'var(--primary)', fontWeight: 'bold', marginBottom: '1rem', display: 'block'}}>Membership Details</label>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Plan Name</label>
                                <select 
                                    value={formData.plan_name}
                                    onChange={e => setFormData({...formData, plan_name: e.target.value})}
                                    required
                                >
                                    <option value="Monthly">Monthly</option>
                                    <option value="Quarterly">Quarterly</option>
                                    <option value="Half Yearly">Half Yearly</option>
                                    <option value="Annually">Annually</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Current Status</label>
                                <select 
                                    value={formData.status}
                                    onChange={e => setFormData({...formData, status: e.target.value})}
                                    required
                                >
                                    <option value="active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Start Date</label>
                                <input 
                                    type="date" 
                                    value={formData.start_date}
                                    onChange={e => setFormData({...formData, start_date: e.target.value})}
                                    required 
                                />
                            </div>
                            <div className="form-group">
                                <label>End Date</label>
                                <input 
                                    type="date" 
                                    value={formData.end_date}
                                    onChange={e => setFormData({...formData, end_date: e.target.value})}
                                    required 
                                />
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Last Payment Date</label>
                                <input 
                                    type="date" 
                                    value={formData.last_payment_date}
                                    onChange={e => setFormData({...formData, last_payment_date: e.target.value})}
                                    required 
                                />
                            </div>
                            <div className="form-group">
                                <label>Next Due Date</label>
                                <input 
                                    type="date" 
                                    value={formData.next_due_date}
                                    onChange={e => setFormData({...formData, next_due_date: e.target.value})}
                                    required 
                                />
                            </div>
                        </div>
                    </div>

                    <div className="form-actions">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn btn-primary">Save Member Record</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default MemberModal;
