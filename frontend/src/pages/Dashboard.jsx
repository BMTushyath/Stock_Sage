import React, { useState, useEffect } from 'react';
import { useStock } from '../context/StockContext';
import StockChart from '../components/StockChart';
import PredictionCard from '../components/PredictionCard';
import NewsPanel from '../components/NewsPanel';
import ScatterPlot from '../components/ScatterPlot';
import { Search, Star, TrendingUp, TrendingDown, Info } from 'lucide-react';
import axios from 'axios';
import { apiUrl, getAuthConfig } from '../lib/api';

const Dashboard = () => {
  const { selectedStock, fetchPrediction, predictionData } = useStock();
  const [searchInput, setSearchInput] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [focalData, setFocalData] = useState({ bullish: 0, bearish: 0, total: 0 });

  useEffect(() => {
    // Fetch Local Focal results for selected stock
    const fetchFocal = async () => {
        try {
            const res = await axios.get(apiUrl(`/focal/results?symbol=${selectedStock}`));
            setFocalData(res.data);
        } catch (err) {
            console.error("Error fetching focal data:", err);
        }
    };
    fetchFocal();
    
    // Check if stock is in watchlist (mocking for now)
    setIsSaved(false);
  }, [selectedStock]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      fetchPrediction(searchInput.toUpperCase());
    }
  };

    const toggleWatchlist = async () => {
    try {
        if (isSaved) {
            await axios.post(apiUrl('/watchlist/remove'), { symbol: selectedStock }, getAuthConfig());
            setIsSaved(false);
        } else {
            await axios.post(apiUrl('/watchlist/add'), { symbol: selectedStock }, getAuthConfig());
            setIsSaved(true);
        }
    } catch (err) {
        console.error("Watchlist error:", err);
    }
  };

  const handleVote = async (decision) => {
    try {
        await axios.post(apiUrl('/focal/vote'), { symbol: selectedStock, decision });
        // Refresh focal data
        const res = await axios.get(apiUrl(`/focal/results?symbol=${selectedStock}`));
        setFocalData(res.data);
    } catch (err) {
        console.error("Voting error:", err);
    }
  };

  return (
    <div className="main-content">
      {/* Header / Search */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
            <h1 style={{ fontSize: '2.25rem', fontWeight: 800, color: 'white' }}>{selectedStock}</h1>
            <button 
                onClick={toggleWatchlist}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: isSaved ? '#06b6d4' : '#94a3b8' }}
            >
                <Star size={24} fill={isSaved ? '#06b6d4' : 'none'} />
            </button>
          </div>
          <p style={{ color: '#94a3b8', fontSize: '1rem' }}>AI-Powered Market Insights & Predictions</p>
        </div>
        
        <form onSubmit={handleSearch} style={{ position: 'relative' }}>
          <Search style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#06b6d4' }} size={20} />
          <input 
            type="text" 
            placeholder="Search stock symbol..." 
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            style={{ 
              width: '360px',
              paddingLeft: '3.25rem',
              height: '52px',
              fontSize: '1rem',
              borderRadius: '1rem'
            }}
          />
        </form>
      </div>

      {/* Top Section: Chart and Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '2rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <StockChart />
          <ScatterPlot />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <PredictionCard />
          
          {/* Local Focal (formerly Crowd Pulse) */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', color: 'white' }}>Local Focal</h3>
                <Info size={16} color="#94a3b8" />
            </div>
            
            <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '0.875rem', color: '#94a3b8', fontWeight: 500 }}>Bullish Sentiments</span>
                  <span style={{ fontSize: '1rem', fontWeight: 700, color: '#06b6d4' }}>{focalData.bullish_percentage || 0}%</span>
                </div>
                <div style={{ height: '12px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '6px', overflow: 'hidden', display: 'flex' }}>
                  <div style={{ width: `${focalData.bullish_percentage || 50}%`, background: 'linear-gradient(90deg, #06b6d4, #22d3ee)' }} />
                  <div style={{ width: `${focalData.bearish_percentage || 50}%`, background: 'linear-gradient(90deg, #f43f5e, #fb7185)' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.75rem' }}>
                  <span style={{ fontSize: '0.875rem', color: '#94a3b8' }}>Bearish</span>
                  <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#f43f5e' }}>{focalData.bearish_percentage || 0}%</span>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
                <button 
                    onClick={() => handleVote('bullish')}
                    className="btn-primary" 
                    style={{ flex: 1, backgroundColor: 'rgba(6, 182, 212, 0.1)', color: '#06b6d4', border: '1px solid rgba(6, 182, 212, 0.2)', boxShadow: 'none' }}
                >
                    <TrendingUp size={18} /> Bull
                </button>
                <button 
                    onClick={() => handleVote('bearish')}
                    className="btn-primary" 
                    style={{ flex: 1, backgroundColor: 'rgba(244, 63, 94, 0.1)', color: '#f43f5e', border: '1px solid rgba(244, 63, 94, 0.2)', boxShadow: 'none' }}
                >
                    <TrendingDown size={18} /> Bear
                </button>
            </div>
            <p style={{ fontSize: '0.75rem', color: '#64748b', textAlign: 'center', marginTop: '1rem' }}>Total votes: {focalData.total_votes || 0}</p>
          </div>

          <div className="card">
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', color: 'white' }}>Quick Market Access</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {['AAPL', 'TSLA', 'NVDA', 'BTC', 'ETH', 'MSFT', 'GOOGL'].map(s => (
                    <button 
                        key={s} 
                        onClick={() => fetchPrediction(s)} 
                        style={{ 
                            padding: '0.5rem 1rem', borderRadius: '0.75rem', backgroundColor: 'rgba(255,255,255,0.03)', 
                            border: '1px solid var(--border)', color: '#cbd5e1', cursor: 'pointer', fontSize: '0.875rem',
                            transition: 'all 0.2s'
                        }}
                        onMouseOver={(e) => e.target.style.borderColor = '#06b6d4'}
                        onMouseOut={(e) => e.target.style.borderColor = 'rgba(6, 182, 212, 0.2)'}
                    >
                        {s}
                    </button>
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bazaar Khabar Section */}
      <div id="bazaar-khabar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '8px', height: '32px', backgroundColor: '#06b6d4', borderRadius: '4px' }}></div>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'white' }}>Bazaar Khabar</h2>
        </div>
        <NewsPanel isGeneral={true} />
      </div>
    </div>
  );
};

export default Dashboard;
