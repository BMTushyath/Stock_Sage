import React from 'react';
import { LayoutDashboard, TrendingUp, History, Bookmark, Bell, Wallet, LogOut } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Sidebar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const storedUser = localStorage.getItem('user');
    let user = null;

    if (storedUser) {
        try {
            user = JSON.parse(storedUser);
        } catch (error) {
            localStorage.removeItem('user');
        }
    }

    const displayName = user?.full_name || user?.name || 'Investor';
    const userInitial = displayName.charAt(0).toUpperCase();

    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
        { name: 'Watchlist', icon: Bookmark, path: '/watchlist' },
        { name: 'Simulator', icon: Wallet, path: '/simulator' },
        { name: 'Backtesting', icon: History, path: '/backtesting' },
        { name: 'Alerts', icon: Bell, path: '/alerts' },
    ];

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div className="sidebar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem', padding: '0 0.5rem' }}>
                <div style={{ padding: '0.5rem', background: 'linear-gradient(135deg, #06b6d4, #0891b2)', borderRadius: '0.75rem', boxShadow: '0 4px 12px rgba(6, 182, 212, 0.3)' }}>
                    <TrendingUp color="white" size={24} />
                </div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.025em', color: '#06b6d4' }}>StockSage</h2>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {menuItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link 
                            key={item.name} 
                            to={item.path}
                            style={{ 
                                display: 'flex', 
                                alignItems: 'center', 
                                gap: '0.75rem', 
                                padding: '0.875rem 1rem', 
                                borderRadius: '0.75rem',
                                textDecoration: 'none',
                                color: isActive ? '#f8fafc' : '#94a3b8',
                                backgroundColor: isActive ? 'rgba(6, 182, 212, 0.15)' : 'transparent',
                                transition: 'all 0.2s',
                                fontWeight: isActive ? 600 : 400,
                                border: isActive ? '1px solid rgba(6, 182, 212, 0.3)' : '1px solid transparent'
                            }}
                        >
                            <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} color={isActive ? '#06b6d4' : '#94a3b8'} />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            <div style={{ marginTop: 'auto', padding: '1.25rem', backgroundColor: 'rgba(6, 182, 212, 0.05)', borderRadius: '1.25rem', border: '1px solid rgba(6, 182, 212, 0.1)' }}>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '1rem' }}>
                    <div style={{ 
                        width: '36px', height: '36px', borderRadius: '50%', 
                        background: 'linear-gradient(135deg, #06b6d4, #0891b2)', 
                        display: 'flex', alignItems: 'center', justifyContent: 'center', 
                        fontSize: '0.875rem', fontWeight: 700, color: 'white' 
                    }}>{userInitial}</div>
                    <div>
                        <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>{displayName}</p>
                        <p style={{ fontSize: '0.75rem', color: '#06b6d4' }}>Pro Member</p>
                    </div>
                </div>
                <button 
                    onClick={handleLogout}
                    style={{ 
                        width: '100%', display: 'flex', alignItems: 'center', gap: '0.5rem', 
                        padding: '0.5rem', color: '#f43f5e', background: 'none', 
                        border: 'none', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500 
                    }}
                >
                    <LogOut size={16} /> Logout
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
