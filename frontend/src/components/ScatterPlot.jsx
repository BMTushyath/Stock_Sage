import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, Cell, LabelList } from 'recharts';
import { apiUrl } from '../lib/api';

const ScatterPlot = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get(apiUrl('/prediction/top-predicted'));
                setData(res.data);
            } catch (err) {
                console.error("Error fetching top predicted:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div className="card">Loading Market Map...</div>;

    return (
        <div className="card" style={{ height: '400px' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: '#06b6d4' }}>Top 10 AI Predictions Map</h3>
            <ResponsiveContainer width="100%" height="85%">
                <ScatterChart margin={{ top: 20, right: 30, bottom: 20, left: 20 }}>
                    <XAxis 
                        type="number" 
                        dataKey="current_price" 
                        name="Current Price" 
                        unit="$" 
                        stroke="#94a3b8"
                        fontSize={12}
                    />
                    <YAxis 
                        type="number" 
                        dataKey="predicted_change_pct" 
                        name="Predicted Change" 
                        unit="%" 
                        stroke="#94a3b8"
                        fontSize={12}
                    />
                    <ZAxis type="number" range={[100, 400]} />
                    <Tooltip 
                        cursor={{ strokeDasharray: '3 3' }}
                        contentStyle={{ backgroundColor: '#1a1d2e', borderColor: '#2d314d', borderRadius: '0.75rem', color: '#f8fafc' }}
                    />
                    <Scatter name="Stocks" data={data}>
                        {data.map((entry, index) => (
                            <Cell 
                                key={`cell-${index}`} 
                                fill={entry.predicted_change_pct >= 0 ? '#06b6d4' : '#f43f5e'} 
                            />
                        ))}
                        <LabelList dataKey="symbol" position="top" fill="#cbd5e1" fontSize={12} offset={10} />
                    </Scatter>
                </ScatterChart>
            </ResponsiveContainer>
        </div>
    );
};

export default ScatterPlot;
