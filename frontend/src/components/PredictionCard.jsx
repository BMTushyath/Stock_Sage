import React from 'react';
import { useStock } from '../context/StockContext';
import { TrendingUp, TrendingDown, Target, Info } from 'lucide-react';

const PredictionCard = () => {
    const { predictionData, loading, error } = useStock();

    if (loading) return <div className="card">Loading Prediction...</div>;
    if (error) return <div className="card text-red">Error: {error}</div>;
    if (!predictionData) return null;

    const { direction, current_price, predicted_price, confidence_score, explanation } = predictionData;
    const isUp = direction === "up";

    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem' }}>AI Prediction</h3>
                <div style={{ 
                    padding: '0.25rem 0.75rem', 
                    borderRadius: '2rem', 
                    backgroundColor: isUp ? 'rgba(34, 211, 238, 0.1)' : 'rgba(244, 63, 94, 0.1)',
                    color: isUp ? '#22d3ee' : '#f43f5e',
                    fontSize: '0.875rem',
                    fontWeight: 600
                }}>
                    {isUp ? 'Bullish' : 'Bearish'}
                </div>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
                <p style={{ color: '#94a3b8', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Predicted Next Price</p>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                    <span style={{ fontSize: '2rem', fontWeight: 700 }}>${predicted_price}</span>
                    <span className={isUp ? 'text-green' : 'text-red'} style={{ fontSize: '0.875rem' }}>
                        {isUp ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                        {(((predicted_price - current_price) / current_price) * 100).toFixed(2)}%
                    </span>
                </div>
            </div>

            <div style={{ backgroundColor: 'rgba(6, 182, 212, 0.05)', padding: '1rem', borderRadius: '0.5rem', border: '1px solid rgba(6, 182, 212, 0.1)' }}>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                    <Info size={16} style={{ color: '#06b6d4', marginTop: '0.1rem' }} />
                    <p style={{ fontSize: '0.875rem', color: '#cbd5e1', lineHeight: '1.4' }}>
                        {explanation}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PredictionCard;
