import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { TrendingUp, Mail, Lock, Loader2, ArrowRight } from 'lucide-react';
import { apiUrl, getApiErrorMessage } from '../lib/api';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        try {
            const res = await axios.post(apiUrl('/auth/login'), { email, password });
            localStorage.setItem('token', res.data.access_token);
            if (res.data.user) {
                localStorage.setItem('user', JSON.stringify(res.data.user));
            }
            navigate('/dashboard');
        } catch (err) {
            setError(getApiErrorMessage(err, 'Login failed. Please try again.'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ 
            minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', 
            background: 'linear-gradient(135deg, #0a111a 0%, #06b6d4 100%)', position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background elements */}
            <div style={{ 
                position: 'absolute', top: '-10%', right: '-10%', width: '500px', height: '500px', 
                borderRadius: '50%', background: 'rgba(6, 182, 212, 0.1)', filter: 'blur(80px)' 
            }}></div>
            <div style={{ 
                position: 'absolute', bottom: '-10%', left: '-10%', width: '400px', height: '400px', 
                borderRadius: '50%', background: 'rgba(244, 63, 94, 0.05)', filter: 'blur(80px)' 
            }}></div>

            <div className="card animate-fade" style={{ width: '100%', maxWidth: '420px', padding: '2.5rem', zIndex: 1 }}>
                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <div style={{ 
                        width: '60px', height: '60px', borderRadius: '1rem', 
                        background: 'linear-gradient(135deg, #06b6d4, #0891b2)', 
                        display: 'flex', alignItems: 'center', justifyContent: 'center', 
                        margin: '0 auto 1.5rem', boxShadow: '0 8px 24px rgba(6, 182, 212, 0.3)' 
                    }}>
                        <TrendingUp color="white" size={32} />
                    </div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem', color: 'white' }}>Welcome Back</h1>
                    <p style={{ color: '#94a3b8' }}>Sign in to continue to StockSage AI</p>
                </div>

                {error && (
                    <div style={{ 
                        backgroundColor: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.2)', 
                        color: '#f43f5e', padding: '0.75rem', borderRadius: '0.75rem', marginBottom: '1.5rem', 
                        fontSize: '0.875rem', textAlign: 'center' 
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.875rem', fontWeight: 500, color: '#cbd5e1' }}>Email Address</label>
                        <div style={{ position: 'relative' }}>
                            <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                            <input 
                                type="email" 
                                placeholder="name@company.com" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                style={{ width: '100%', paddingLeft: '2.75rem' }}
                            />
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.875rem', fontWeight: 500, color: '#cbd5e1' }}>Password</label>
                        <div style={{ position: 'relative' }}>
                            <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                            <input 
                                type="password" 
                                placeholder="••••••••" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                style={{ width: '100%', paddingLeft: '2.75rem' }}
                            />
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        className="btn-primary" 
                        disabled={loading}
                        style={{ marginTop: '0.5rem', width: '100%' }}
                    >
                        {loading ? <Loader2 className="animate-spin" size={20} /> : <>Sign In <ArrowRight size={18} /></>}
                    </button>
                </form>

                <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                    <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>
                        Don't have an account? <Link to="/register" style={{ color: '#06b6d4', textDecoration: 'none', fontWeight: 600 }}>Create account</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
