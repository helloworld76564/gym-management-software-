import React, { useState } from 'react';
import { supabase } from '../subabaseclient';

const Login = () => {
    // modes: 'login', 'signup', 'forgot', 'otp'
    const [mode, setMode] = useState('login');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [message, setMessage] = useState(null);

    // Form states
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [otp, setOtp] = useState('');
    const [otpSent, setOtpSent] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setMessage(null);
        setLoading(true);

        try {
            if (mode === 'signup') {
                if (otpSent) {
                    const { error } = await supabase.auth.verifyOtp({
                        email,
                        token: otp,
                        type: 'signup'
                    });
                    if (error) throw error;
                    // Verified successfully
                } else {
                    const { error } = await supabase.auth.signUp({
                        email,
                        password,
                        options: { data: { full_name: name } }
                    });
                    if (error) throw error;
                    setOtpSent(true);
                    setMessage('Verification code sent! Please check your email to complete registration.');
                }
            } else if (mode === 'login') {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;
                // successful login will automatically trigger auth state change in App.jsx
            } else if (mode === 'forgot') {
                const { error } = await supabase.auth.resetPasswordForEmail(email);
                if (error) throw error;
                setMessage('Password reset instructions have been sent to your email.');
            } else if (mode === 'otp') {
                if (otpSent) {
                    const { error } = await supabase.auth.verifyOtp({
                        email,
                        token: otp,
                        type: 'email'
                    });
                    if (error) throw error;
                } else {
                    const { error } = await supabase.auth.signInWithOtp({ email });
                    if (error) throw error;
                    setOtpSent(true);
                    setMessage('OTP code sent! Please check your email inbox.');
                }
            }
        } catch (err) {
            setError(err.message || 'An error occurred during authentication.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container fade-in">
            <div className="login-box">
                <div className="logo" style={{justifyContent: 'center', marginBottom: '2rem', fontSize: '2rem'}}>
                    <i className="fas fa-dumbbell"></i>
                    <span>Gym<span>Master</span></span>
                </div>
                
                <h2 style={{textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.8rem', fontWeight: '700'}}>
                    {mode === 'login' && 'Welcome Back'}
                    {mode === 'signup' && 'Create Account'}
                    {mode === 'forgot' && 'Reset Password'}
                    {mode === 'otp' && 'Login with OTP'}
                </h2>

                {error && <div style={{backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', padding: '0.75rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.9rem', border: '1px solid var(--danger)'}}>{error}</div>}
                {message && <div style={{backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', padding: '0.75rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.9rem', border: '1px solid var(--success)'}}>{message}</div>}

                <form onSubmit={handleSubmit}>
                    {mode === 'signup' && (
                        <div className="form-group">
                            <label>Full Name</label>
                            <input type="text" placeholder="John Doe" required value={name} onChange={e => setName(e.target.value)} disabled={otpSent} />
                        </div>
                    )}
                    
                    {(mode === 'login' || mode === 'signup' || mode === 'forgot' || mode === 'otp') && (
                        <div className="form-group">
                            <label>Email Address</label>
                            <input type="email" placeholder="you@example.com" required value={email} onChange={e => setEmail(e.target.value)} disabled={otpSent} />
                        </div>
                    )}

                    {(mode === 'login' || mode === 'signup') && (
                        <div className="form-group">
                            <label>Password</label>
                            <input type="password" placeholder="••••••••" required value={password} onChange={e => setPassword(e.target.value)} disabled={mode === 'signup' && otpSent} />
                        </div>
                    )}

                    {(mode === 'otp' || mode === 'signup') && otpSent && (
                        <div className="form-group fade-in">
                            <label>Enter Verification Code</label>
                            <input type="text" placeholder="123456" required value={otp} onChange={e => setOtp(e.target.value)} />
                        </div>
                    )}

                    {mode === 'login' && (
                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', fontSize: '0.85rem'}}>
                            <label style={{display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0, cursor: 'pointer', color: 'var(--text-dim)'}}>
                                <input type="checkbox" style={{width: 'auto', padding: 0, cursor: 'pointer'}} /> Remember me
                            </label>
                            <span 
                                style={{color: 'var(--primary)', cursor: 'pointer', transition: 'var(--transition)'}} 
                                onClick={() => { setMode('forgot'); setError(null); setMessage(null); }}
                            >
                                Forgot password?
                            </span>
                        </div>
                    )}

                    <button type="submit" className="btn btn-primary" style={{width: '100%', padding: '1rem', fontSize: '1rem', marginTop: '0.5rem'}} disabled={loading}>
                        {loading ? 'Processing...' : (
                            <>
                                {mode === 'login' && 'Sign In'}
                                {mode === 'signup' && !otpSent && 'Create Account'}
                                {mode === 'signup' && otpSent && 'Verify Account'}
                                {mode === 'forgot' && 'Send Reset Link'}
                                {mode === 'otp' && !otpSent && 'Send OTP'}
                                {mode === 'otp' && otpSent && 'Verify & Login'}
                            </>
                        )}
                    </button>
                </form>

                <div className="auth-links" style={{marginTop: '2rem', textAlign: 'center', fontSize: '0.95rem', color: 'var(--text-dim)', display: 'flex', flexDirection: 'column', gap: '0.75rem'}}>
                    {mode === 'login' && (
                        <>
                            <div>
                                Don't have an account? <span style={{color: 'var(--primary)', cursor: 'pointer', fontWeight: '600'}} onClick={() => { setMode('signup'); setOtpSent(false); setError(null); setMessage(null); }}>Sign up</span>
                            </div>
                            <div>
                                Prefer not to use a password? <span style={{color: 'var(--secondary)', cursor: 'pointer', fontWeight: '600'}} onClick={() => { setMode('otp'); setOtpSent(false); setError(null); setMessage(null); }}>Login with OTP</span>
                            </div>
                        </>
                    )}
                    {mode === 'signup' && (
                        <div>
                            Already have an account? <span style={{color: 'var(--primary)', cursor: 'pointer', fontWeight: '600'}} onClick={() => { setMode('login'); setError(null); setMessage(null); }}>Sign in</span>
                        </div>
                    )}
                    {(mode === 'forgot' || mode === 'otp') && (
                        <div>
                            Back to <span style={{color: 'var(--primary)', cursor: 'pointer', fontWeight: '600'}} onClick={() => { setMode('login'); setError(null); setMessage(null); }}>Sign in</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Login;
