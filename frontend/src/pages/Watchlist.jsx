import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useStock } from '../context/StockContext';
import { Bookmark, TrendingUp, TrendingDown, Trash2, ExternalLink } from 'lucide-react';
import { apiUrl, getAuthConfig } from '../lib/api';

const Watchlist = () => {
    const [stocks, setStocks] = useState([]);
    const [loading, setLoading] = useState(true);
    const { fetchPrediction } = useStock();

    const fetchWatchlist = async () => {
        setLoading(true);
        try {
            const res = await axios.get(apiUrl('/watchlist/get'), getAuthConfig());
            
            // For each symbol, fetch basic data (mocking price for now)
            const details = res.data.symbols.map(s => ({
                symbol: s,
                price: (Math.random() * 1000 + 100).toFixed(2),
                change: (Math.random() * 10 - 5).toFixed(2)
            }));
            setStocks(details);
        } catch (err) {
            console.error("Watchlist fetch error", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWatchlist();
    }, []);

    const removeStock = async (symbol) => {
        try {
            await axios.post(apiUrl('/watchlist/remove'), { symbol }, getAuthConfig());
            setStocks(stocks.filter(s => s.symbol !== symbol));
        } catch (err) {
            console.error("Remove error", err);
        }
    };

    if (loading) return <div className="main-content"><h1>Loading Watchlist...</h1></div>;

    return (
        <div className="main-content">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
                <div style={{ padding: '0.75rem', backgroundColor: 'rgba(6, 182, 212, 0.1)', borderRadius: '1rem' }}>
                    <Bookmark color="#06b6d4" size={28} />
                </div>
                <div>
                    <h1 style={{ fontSize: '2.25rem', fontWeight: 800 }}>Your Watchlist</h1>
                    <p style={{ color: '#94a3b8' }}>Monitor your favorite assets and AI predictions</p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
                {stocks.length === 0 ? (
                    <div className="card" style={{ gridColumn: '1/-1', textAlign: 'center', padding: '4rem' }}>
                        <Bookmark size={48} color="#2d314d" style={{ marginBottom: '1rem' }} />
                        <h3 style={{ color: '#94a3b8', marginBottom: '1rem' }}>Your watchlist is empty</h3>
                        <p style={{ color: '#64748b' }}>Search for stocks in the dashboard and save them here.</p>
                    </div>
                ) : (
                    stocks.map((s) => (
                        <div key={s.symbol} className="card animate-fade" style={{ position: 'relative' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                                <div>
                                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{s.symbol}</h2>
                                    <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>Real-time Insight</p>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>${s.price}</p>
                                    <p style={{ color: s.change >= 0 ? '#22d3ee' : '#f43f5e', fontSize: '0.875rem', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '4px' }}>
                                        {s.change >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                                        {s.change}%
                                    </p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '0.75rem' }}>
                                <button 
                                    onClick={() => { fetchPrediction(s.symbol); window.location.href='/dashboard'; }}
                                    className="btn-primary" 
                                    style={{ flex: 1, fontSize: '0.875rem' }}
                                >
                                    View Analytics <ExternalLink size={14} />
                                </button>
                                <button 
                                    onClick={() => removeStock(s.symbol)}
                                    style={{ 
                                        padding: '0.75rem', borderRadius: '0.75rem', border: '1px solid rgba(244, 63, 94, 0.2)', 
                                        color: '#f43f5e', background: 'rgba(244, 63, 94, 0.05)', cursor: 'pointer' 
                                    }}
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Watchlist;
