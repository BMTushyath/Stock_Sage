import React, { useState, useEffect } from 'react';
import { useStock } from '../context/StockContext';
import { Bell, Plus, Trash2, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import axios from 'axios';
import { apiUrl, getAuthConfig } from '../lib/api';

const Alerts = () => {
    const { selectedStock } = useStock();
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [condition, setCondition] = useState('price_above');
    const [value, setValue] = useState('');

    const fetchAlerts = async () => {
        setLoading(true);
        try {
            const res = await axios.get(apiUrl('/alerts/get'), getAuthConfig());
            setAlerts(res.data.alerts);
        } catch (err) {
            console.error("Alerts fetch error", err);
        } finally {
            setLoading(false);
        }
    };

    const createAlert = async () => {
        if (!value) return;
        try {
            await axios.post(apiUrl('/alerts/create'), {
                symbol: selectedStock,
                condition,
                value: parseFloat(value)
            }, getAuthConfig());
            setValue('');
            fetchAlerts();
        } catch (err) {
            console.error("Create alert error", err);
        }
    };

    const deleteAlert = async (id) => {
        try {
            await axios.delete(apiUrl(`/alerts/${id}`), getAuthConfig());
            setAlerts(alerts.filter(a => a._id !== id));
        } catch (err) {
            console.error("Delete alert error", err);
        }
    };

    useEffect(() => {
        fetchAlerts();
    }, []);

    return (
        <div className="main-content">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
                <div style={{ padding: '0.75rem', backgroundColor: 'rgba(6, 182, 212, 0.1)', borderRadius: '1rem' }}>
                    <Bell color="#06b6d4" size={28} />
                </div>
                <div>
                    <h1 style={{ fontSize: '2.25rem', fontWeight: 800 }}>Smart Alerts</h1>
                    <p style={{ color: '#94a3b8' }}>Real-time notifications for market movements</p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '400px 1fr', gap: '2rem' }}>
                <div className="card">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'white' }}>Create New Alert</h3>
                    
                    <div style={{ marginBottom: '1.25rem' }}>
                        <label style={{ display: 'block', fontSize: '0.875rem', color: '#94a3b8', marginBottom: '0.5rem' }}>Stock Symbol</label>
                        <input type="text" value={selectedStock} readOnly style={{ width: '100%', opacity: 0.6 }} />
                    </div>

                    <div style={{ marginBottom: '1.25rem' }}>
                        <label style={{ display: 'block', fontSize: '0.875rem', color: '#94a3b8', marginBottom: '0.5rem' }}>Condition</label>
                        <select 
                            value={condition} 
                            onChange={(e) => setCondition(e.target.value)}
                            style={{ 
                                width: '100%', background: 'rgba(10, 17, 26, 0.6)', 
                                border: '1px solid var(--border)', borderRadius: '0.75rem', 
                                padding: '0.75rem', color: 'white', outline: 'none'
                            }}
                        >
                            <option value="price_above">Price Rises Above</option>
                            <option value="price_below">Price Drops Below</option>
                            <option value="rsi_low">RSI Overbought (&gt;70)</option>
                            <option value="rsi_high">RSI Oversold (&lt;30)</option>
                        </select>
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ display: 'block', fontSize: '0.875rem', color: '#94a3b8', marginBottom: '0.5rem' }}>Threshold Value</label>
                        <input 
                            type="number" 
                            placeholder="e.g. 250.00" 
                            value={value} 
                            onChange={(e) => setValue(e.target.value)}
                            style={{ width: '100%' }}
                        />
                    </div>

                    <button onClick={createAlert} className="btn-primary" style={{ width: '100%' }}>
                        <Plus size={18} /> Create Alert
                    </button>
                </div>

                <div className="card">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'white' }}>Active Alerts</h3>
                    
                    {loading ? (
                        <p style={{ color: '#94a3b8' }}>Loading alerts...</p>
                    ) : alerts.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '3rem' }}>
                            <Bell size={48} color="#2d314d" style={{ marginBottom: '1rem' }} />
                            <p style={{ color: '#64748b' }}>No alerts configured yet.</p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {alerts.map((alert) => (
                                <div key={alert._id} style={{ 
                                    padding: '1.25rem', borderRadius: '1rem', backgroundColor: 'rgba(255,255,255,0.02)', 
                                    border: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                                }}>
                                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                        <div style={{ 
                                            padding: '0.5rem', borderRadius: '0.75rem', 
                                            backgroundColor: alert.triggered ? 'rgba(34, 211, 238, 0.1)' : 'rgba(245, 158, 11, 0.1)' 
                                        }}>
                                            {alert.triggered ? <CheckCircle size={20} color="#22d3ee" /> : <Clock size={20} color="#f59e0b" />}
                                        </div>
                                        <div>
                                            <p style={{ fontWeight: 600 }}>{alert.symbol} {alert.condition.replace('_', ' ')} {alert.value}</p>
                                            <p style={{ fontSize: '0.75rem', color: '#64748b' }}>Set on {alert.created_at}</p>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        {alert.triggered && <span style={{ fontSize: '0.75rem', color: '#22d3ee', fontWeight: 600 }}>Triggered</span>}
                                        <button 
                                            onClick={() => deleteAlert(alert._id)}
                                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#f43f5e', padding: '0.5rem' }}
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className="card" style={{ marginTop: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'center', backgroundColor: 'rgba(6, 182, 212, 0.02)' }}>
                <div style={{ padding: '0.75rem', backgroundColor: 'rgba(6, 182, 212, 0.1)', borderRadius: '1rem' }}>
                    <AlertCircle color="#06b6d4" size={24} />
                </div>
                <div>
                    <h4 style={{ color: '#06b6d4', marginBottom: '0.25rem' }}>Alert Delivery</h4>
                    <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>Alerts are currently displayed in the dashboard. Email and SMS notifications are coming soon to Pro members.</p>
                </div>
            </div>
        </div>
    );
};

export default Alerts;
