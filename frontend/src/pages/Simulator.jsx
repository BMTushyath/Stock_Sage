import React, { useState } from 'react';
import { useStock } from '../context/StockContext';
import { Wallet, TrendingUp, RefreshCcw, AlertTriangle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import axios from 'axios';
import { apiUrl } from '../lib/api';

const Simulator = () => {
    const { selectedStock } = useStock();
    const [amount, setAmount] = useState(1000);
    const [days, setDays] = useState(30);
    const [riskLevel, setRiskLevel] = useState('moderate');
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);

    const runSimulation = async () => {
        setLoading(true);
        try {
            const res = await axios.post(apiUrl('/simulation/simulate'), {
                symbol: selectedStock,
                amount: parseFloat(amount),
                days: parseInt(days),
                risk_level: riskLevel
            });
            setResults(res.data);
        } catch (err) {
            console.error("Simulation error", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="main-content">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
                <div style={{ padding: '0.75rem', backgroundColor: 'rgba(6, 182, 212, 0.1)', borderRadius: '1rem' }}>
                    <Wallet color="#06b6d4" size={28} />
                </div>
                <div>
                    <h1 style={{ fontSize: '2.25rem', fontWeight: 800 }}>Investment Simulator</h1>
                    <p style={{ color: '#94a3b8' }}>Project your potential returns for <strong>{selectedStock}</strong></p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '350px 1fr', gap: '2rem' }}>
                <div className="card">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'white' }}>Configuration</h3>
                    
                    <div style={{ marginBottom: '1.25rem' }}>
                        <label style={{ display: 'block', fontSize: '0.875rem', color: '#94a3b8', marginBottom: '0.5rem' }}>Initial Investment ($)</label>
                        <input 
                            type="number" 
                            value={amount} 
                            onChange={(e) => setAmount(e.target.value)}
                            style={{ width: '100%' }}
                        />
                    </div>

                    <div style={{ marginBottom: '1.25rem' }}>
                        <label style={{ display: 'block', fontSize: '0.875rem', color: '#94a3b8', marginBottom: '0.5rem' }}>Duration (Days)</label>
                        <input 
                            type="number" 
                            value={days} 
                            onChange={(e) => setDays(e.target.value)}
                            style={{ width: '100%' }}
                        />
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ display: 'block', fontSize: '0.875rem', color: '#94a3b8', marginBottom: '0.5rem' }}>Risk Level</label>
                        <select 
                            value={riskLevel} 
                            onChange={(e) => setRiskLevel(e.target.value)}
                            style={{ 
                                width: '100%', 
                                background: 'rgba(10, 17, 26, 0.6)', 
                                border: '1px solid var(--border)', 
                                borderRadius: '0.75rem', 
                                padding: '0.75rem', 
                                color: 'white',
                                outline: 'none'
                            }}
                        >
                            <option value="conservative">Conservative (Low Yield)</option>
                            <option value="moderate">Moderate (Standard)</option>
                            <option value="aggressive">Aggressive (High Volatility)</option>
                        </select>
                    </div>

                    <button 
                        onClick={runSimulation}
                        className="btn-primary" 
                        style={{ width: '100%' }}
                        disabled={loading}
                    >
                        {loading ? <RefreshCcw className="animate-spin" size={18} /> : <TrendingUp size={18} />}
                        {loading ? 'Simulating...' : 'Run Simulation'}
                    </button>
                </div>

                <div className="card">
                    {results ? (
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                                <div>
                                    <h3 style={{ fontSize: '1.25rem', color: 'white' }}>Projection Results</h3>
                                    <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>Based on current market volatility and ML sentiment</p>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <p style={{ fontSize: '1.75rem', fontWeight: 800, color: results.percentage_return >= 0 ? '#22d3ee' : '#f43f5e' }}>
                                        {results.percentage_return >= 0 ? '+' : ''}{results.percentage_return}%
                                    </p>
                                    <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>Est. Return</p>
                                </div>
                            </div>

                            <div style={{ height: '350px', width: '100%', marginBottom: '2rem' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={results.graph_data}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                        <XAxis 
                                            dataKey="day" 
                                            stroke="#64748b" 
                                            fontSize={12} 
                                            tickLine={false} 
                                            axisLine={false}
                                        />
                                        <YAxis 
                                            stroke="#64748b" 
                                            fontSize={12} 
                                            tickLine={false} 
                                            axisLine={false}
                                            tickFormatter={(val) => `$${val}`}
                                        />
                                        <Tooltip 
                                            contentStyle={{ backgroundColor: '#1a2332', border: '1px solid rgba(6, 182, 212, 0.2)', borderRadius: '0.75rem' }}
                                            itemStyle={{ color: '#06b6d4' }}
                                        />
                                        <Line 
                                            type="monotone" 
                                            dataKey="value" 
                                            stroke="#06b6d4" 
                                            strokeWidth={3} 
                                            dot={false} 
                                            activeDot={{ r: 6, fill: '#06b6d4' }}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div style={{ padding: '1rem', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.25rem' }}>Initial Capital</p>
                                    <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>${results.initial_amount}</p>
                                </div>
                                <div style={{ padding: '1rem', backgroundColor: 'rgba(6, 182, 212, 0.05)', borderRadius: '1rem', border: '1px solid rgba(6, 182, 212, 0.1)' }}>
                                    <p style={{ fontSize: '0.75rem', color: '#06b6d4', marginBottom: '0.25rem' }}>Projected Value</p>
                                    <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>${results.final_amount}</p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#64748b', textAlign: 'center' }}>
                            <div style={{ padding: '1.5rem', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: '50%', marginBottom: '1.5rem' }}>
                                <TrendingUp size={48} color="#2d314d" />
                            </div>
                            <h3>Ready to Simulate?</h3>
                            <p style={{ maxWidth: '300px', margin: '0.5rem auto' }}>Configure your investment parameters on the left and see how your portfolio might perform.</p>
                        </div>
                    )}
                </div>
            </div>

            <div className="card" style={{ marginTop: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'center', border: '1px solid rgba(245, 158, 11, 0.2)', backgroundColor: 'rgba(245, 158, 11, 0.02)' }}>
                <div style={{ padding: '0.75rem', backgroundColor: 'rgba(245, 158, 11, 0.1)', borderRadius: '1rem' }}>
                    <AlertTriangle color="#f59e0b" size={24} />
                </div>
                <div>
                    <h4 style={{ color: '#f59e0b', marginBottom: '0.25rem' }}>Simulation Disclaimer</h4>
                    <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>This simulation is for educational purposes only. Past performance does not guarantee future results. Market investments carry inherent risks.</p>
                </div>
            </div>
        </div>
    );
};

export default Simulator;
