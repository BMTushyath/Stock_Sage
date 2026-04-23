import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useStock } from '../context/StockContext';
import { ExternalLink, Newspaper } from 'lucide-react';
import { apiUrl } from '../lib/api';

const NewsPanel = ({ isGeneral = false }) => {
    const { selectedStock } = useStock();
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNews = async () => {
            setLoading(true);
            try {
                const endpoint = isGeneral 
                    ? apiUrl('/news/bazaar-khabar')
                    : apiUrl(`/news/get-news?symbol=${selectedStock}`);
                const res = await axios.get(endpoint);
                setNews(res.data.news || []);
            } catch (err) {
                console.error("News fetch error", err);
            } finally {
                setLoading(false);
            }
        };
        fetchNews();
    }, [selectedStock, isGeneral]);

    if (loading) return (
        <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '200px' }}>
            <div className="animate-spin" style={{ width: '30px', height: '30px', border: '3px solid rgba(6, 182, 212, 0.2)', borderTopColor: '#06b6d4', borderRadius: '50%' }}></div>
        </div>
    );

    return (
        <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                <Newspaper color="#06b6d4" size={20} />
                <h3 style={{ fontSize: '1.25rem', color: 'white' }}>{isGeneral ? 'Market Highlights' : `Latest ${selectedStock} News`}</h3>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: isGeneral ? 'repeat(auto-fill, minmax(300px, 1fr))' : '1fr', gap: '1.5rem' }}>
                {news.length === 0 ? <p style={{ color: '#94a3b8' }}>No recent news found.</p> : (
                    news.map((item, i) => (
                        <div key={i} style={{ 
                            padding: '1rem', 
                            borderRadius: '1rem',
                            backgroundColor: 'rgba(255,255,255,0.02)',
                            border: '1px solid rgba(255,255,255,0.05)',
                            transition: 'all 0.3s ease'
                        }} onMouseOver={(e) => e.currentTarget.style.borderColor = 'rgba(6, 182, 212, 0.3)'}
                           onMouseOut={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                                <span style={{ color: '#06b6d4', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase' }}>{item.source}</span>
                                <span style={{ color: '#64748b', fontSize: '0.75rem' }}>{new Date(item.publishedAt).toLocaleDateString()}</span>
                            </div>
                            {item.image && (
                                <img src={item.image} alt={item.title} style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '0.75rem', marginBottom: '1rem' }} />
                            )}
                            <a href={item.url} target="_blank" rel="noreferrer" style={{ 
                                textDecoration: 'none', 
                                color: '#f8fafc', 
                                fontSize: '1.1rem', 
                                fontWeight: 600,
                                display: 'block',
                                marginBottom: '0.75rem',
                                lineHeight: '1.4'
                            }}>
                                {item.title} <ExternalLink size={14} style={{ marginLeft: '4px', opacity: 0.5 }} />
                            </a>
                            <p style={{ color: '#94a3b8', fontSize: '0.875rem', lineHeight: '1.6' }}>
                                {item.description?.slice(0, 120)}...
                            </p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default NewsPanel;
