import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import axios from 'axios';
import { useStock } from '../context/StockContext';
import { apiUrl } from '../lib/api';

const StockChart = () => {
    const { selectedStock } = useStock();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            setLoading(true);
            try {
                const res = await axios.get(apiUrl(`/stock/get-historical-data?symbol=${selectedStock}`));
                // Format for chart: date and close
                const chartData = res.data.history.map(item => ({
                    time: item.date.split(' ')[0],
                    price: item.close
                })).reverse(); // yfinance history comes newest first sometimes, usually oldest first. Let's ensure order.
                
                // Sort by date to be safe
                chartData.sort((a,b) => new Date(a.time) - new Date(b.time));
                
                setData(chartData);
            } catch (err) {
                console.error("Chart data error", err);
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, [selectedStock]);

    if (loading) return <div className="card" style={{ height: '400px' }}>Loading Chart...</div>;

    return (
        <div className="card" style={{ height: '450px' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>{selectedStock} Price History</h3>
            <div style={{ width: '100%', height: '350px' }}>
                <ResponsiveContainer>
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#2d314d" vertical={false} />
                        <XAxis 
                            dataKey="time" 
                            stroke="#94a3b8" 
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                        />
                        <YAxis 
                            domain={['auto', 'auto']} 
                            stroke="#94a3b8" 
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(val) => `$${val}`}
                        />
                        <Tooltip 
                            contentStyle={{ 
                                backgroundColor: '#1a1d2e', 
                                border: '1px solid #2d314d',
                                borderRadius: '0.5rem',
                                color: '#f8fafc'
                            }}
                            itemStyle={{ color: '#06b6d4' }}
                        />
                        <Area 
                            type="monotone" 
                            dataKey="price" 
                            stroke="#06b6d4" 
                            strokeWidth={2}
                            fillOpacity={1} 
                            fill="url(#colorPrice)" 
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default StockChart;
