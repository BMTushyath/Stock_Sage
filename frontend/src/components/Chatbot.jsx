import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot } from 'lucide-react';
import { useStock } from '../context/StockContext';
import axios from 'axios';
import { apiUrl, getApiErrorMessage } from '../lib/api';

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hello! I am your StockSage AI assistant. How can I help you with your investments today?' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const { selectedStock, predictionData } = useStock();
    const chatEndRef = useRef(null);

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        const userMsg = { role: 'user', content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            const context = {
                symbol: selectedStock,
                prediction: predictionData?.direction,
                sentiment: predictionData?.sentiment_label
            };

            const res = await axios.post(apiUrl('/chat/chat'), {
                messages: [...messages, userMsg],
                context: context
            });

            setMessages(prev => [...prev, { role: 'assistant', content: res.data.response }]);
        } catch (err) {
            const errorMsg = getApiErrorMessage(err, 'Sorry, I encountered an error. Please try again later.');
            setMessages(prev => [...prev, { role: 'assistant', content: errorMsg }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* Floating Toggle Button */}
            <button 
                onClick={() => setIsOpen(!isOpen)}
                style={{ 
                    position: 'fixed', bottom: '2rem', right: '2rem',
                    width: '64px', height: '64px', borderRadius: '1rem',
                    background: 'linear-gradient(135deg, #06b6d4, #0891b2)', color: 'white',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 10px 30px rgba(6, 182, 212, 0.4)',
                    border: 'none', cursor: 'pointer', zIndex: 100,
                    transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1) rotate(5deg)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1) rotate(0deg)'}
            >
                {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
            </button>

            {/* Chat Panel */}
            {isOpen && (
                <div style={{ 
                    position: 'fixed', bottom: '6.5rem', right: '2rem',
                    width: '420px', height: '620px',
                    backgroundColor: 'rgba(10, 17, 26, 0.95)', border: '1px solid rgba(6, 182, 212, 0.3)',
                    borderRadius: '1.5rem', boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
                    display: 'flex', flexDirection: 'column', zIndex: 100,
                    overflow: 'hidden', backdropFilter: 'blur(16px)',
                    animation: 'fadeIn 0.3s ease-out'
                }}>
                    {/* Header */}
                    <div style={{ padding: '1.5rem', background: 'linear-gradient(135deg, #06b6d4, #0891b2)', color: 'white' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{ padding: '0.5rem', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '0.75rem' }}>
                                <Bot size={24} />
                            </div>
                            <div>
                                <h4 style={{ fontWeight: 700, fontSize: '1.1rem' }}>StockSage Assistant</h4>
                                <p style={{ fontSize: '0.75rem', opacity: 0.9 }}>AI Analysis • Active: {selectedStock}</p>
                            </div>
                        </div>
                    </div>

                    {/* Messages */}
                    <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        {messages.map((msg, i) => {
                            const isAI = msg.role === 'assistant';
                            return (
                                <div key={i} style={{ 
                                    alignSelf: isAI ? 'flex-start' : 'flex-end',
                                    maxWidth: '85%',
                                    display: 'flex', gap: '0.75rem',
                                    flexDirection: isAI ? 'row' : 'row-reverse'
                                }}>
                                    <div style={{ 
                                        padding: '1rem 1.25rem', 
                                        borderRadius: isAI ? '0 1.25rem 1.25rem 1.25rem' : '1.25rem 0 1.25rem 1.25rem',
                                        backgroundColor: isAI ? 'rgba(255,255,255,0.05)' : '#06b6d4',
                                        color: isAI ? '#cbd5e1' : 'white',
                                        fontSize: '0.925rem',
                                        lineHeight: '1.6',
                                        border: isAI ? '1px solid rgba(255,255,255,0.1)' : 'none',
                                        boxShadow: isAI ? 'none' : '0 4px 12px rgba(6, 182, 212, 0.2)'
                                    }}>
                                        {msg.content}
                                    </div>
                                </div>
                            );
                        })}
                        {loading && (
                            <div style={{ alignSelf: 'flex-start', padding: '1rem', borderRadius: '0 1.25rem 1.25rem 1.25rem', backgroundColor: 'rgba(255,255,255,0.05)', color: '#64748b', fontSize: '0.875rem' }}>
                                <div className="animate-pulse">Thinking...</div>
                            </div>
                        )}
                        <div ref={chatEndRef} />
                    </div>

                    {/* Input */}
                    <form onSubmit={handleSend} style={{ padding: '1.5rem', borderTop: '1px solid rgba(6, 182, 212, 0.1)' }}>
                        <div style={{ display: 'flex', gap: '0.75rem' }}>
                            <input 
                                type="text" 
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask StockSage..."
                                style={{ 
                                    flex: 1, backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(6, 182, 212, 0.2)', 
                                    borderRadius: '1rem', padding: '0.875rem 1.25rem', color: 'white',
                                    outline: 'none'
                                }}
                            />
                            <button type="submit" className="btn-primary" style={{ padding: '0.875rem', width: '52px' }}>
                                <Send size={20} />
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </>
    );
};

export default Chatbot;
