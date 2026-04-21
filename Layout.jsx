import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Car, Wrench, LogOut, Bell } from 'lucide-react';
import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Layout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await api.get('/notifications/unread');
        setUnreadCount(res.data.length);
      } catch (err) {
        console.error(err);
      }
    };
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 60000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/vehicles', label: 'My Fleet', icon: Car },
    { path: '/services', label: 'Service Logs', icon: Wrench },
  ];

  return (
    <div className="app-container">
      {/* Sidebar */}
      <div className="glass-panel" style={{ width: '250px', margin: '1rem', display: 'flex', flexDirection: 'column', borderRadius: '16px' }}>
        <div style={{ padding: '2rem 1.5rem', textAlign: 'center' }}>
          <h1 className="text-gradient" style={{ fontSize: '1.25rem', margin: 0 }}>AutoTracker OS</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '0.5rem' }}>v2.0.4 Online</p>
        </div>

        <nav style={{ flex: 1, padding: '0 1rem' }}>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <li key={item.path}>
                  <Link 
                    to={item.path} 
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '1rem',
                      borderRadius: '8px',
                      textDecoration: 'none',
                      color: isActive ? '#fff' : 'var(--text-secondary)',
                      background: isActive ? 'rgba(0, 243, 255, 0.1)' : 'transparent',
                      borderLeft: isActive ? '3px solid var(--neon-blue)' : '3px solid transparent',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <Icon size={20} color={isActive ? 'var(--neon-blue)' : 'currentColor'} />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div style={{ padding: '1.5rem', borderTop: '1px solid var(--panel-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--neon-blue), var(--neon-purple))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div style={{ overflow: 'hidden' }}>
              <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: 'bold', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{user?.name}</p>
              <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{user?.email}</p>
            </div>
          </div>
          <button 
            onClick={logout}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'transparent', border: 'none', color: 'var(--neon-red)', cursor: 'pointer', fontSize: '0.9rem', width: '100%', padding: '0.5rem 0'
            }}
          >
            <LogOut size={16} /> Disconnect
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="main-content">
        {/* Topbar */}
        <header style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
          <div className="glass-panel" style={{ padding: '0.5rem 1rem', borderRadius: '30px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
             <div style={{ position: 'relative', cursor: 'pointer' }}>
                <Bell size={20} color="var(--text-secondary)" />
                {unreadCount > 0 && (
                  <span style={{ position: 'absolute', top: '-5px', right: '-5px', background: 'var(--neon-red)', color: '#fff', fontSize: '0.6rem', padding: '2px 5px', borderRadius: '10px', boxShadow: '0 0 10px var(--neon-red)' }}>
                    {unreadCount}
                  </span>
                )}
             </div>
          </div>
        </header>

        {/* Page Content */}
        <Outlet />
      </div>
    </div>
  );
}
