import { useState, useEffect } from 'react';
import api from '../api/axios';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { Car, Wrench, DollarSign, Bell } from 'lucide-react';

export default function Dashboard() {
  const [metrics, setMetrics] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [metricsRes, notifRes] = await Promise.all([
          api.get('/analytics/dashboard'),
          api.get('/notifications')
        ]);
        setMetrics(metricsRes.data);
        setNotifications(notifRes.data);
      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const markAsRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      setNotifications(notifications.map(n => n.id === id ? { ...n, isRead: true } : n));
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <div style={{ color: 'var(--text-secondary)' }}>Initializing telemetry...</div>;

  return (
    <div>
      <h2 style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>System <span className="text-gradient">Overview</span></h2>

      {/* Metrics Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(0, 243, 255, 0.1)', padding: '1rem', borderRadius: '12px' }}>
            <Car color="var(--neon-blue)" size={24} />
          </div>
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>Active Vehicles</p>
            <h3 style={{ fontSize: '1.5rem' }}>{metrics?.totalVehicles || 0}</h3>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(176, 38, 255, 0.1)', padding: '1rem', borderRadius: '12px' }}>
            <Wrench color="var(--neon-purple)" size={24} />
          </div>
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>Service Records</p>
            <h3 style={{ fontSize: '1.5rem' }}>{metrics?.totalServiceRecords || 0}</h3>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(57, 255, 20, 0.1)', padding: '1rem', borderRadius: '12px' }}>
            <DollarSign color="var(--neon-green)" size={24} />
          </div>
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>Total Investment</p>
            <h3 style={{ fontSize: '1.5rem' }}>${metrics?.totalSpent?.toFixed(2) || '0.00'}</h3>
          </div>
        </div>

      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        
        {/* Chart */}
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Expenditure Analysis</h3>
          <div style={{ height: '300px' }}>
            {metrics?.monthlyCostData?.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={metrics.monthlyCostData}>
                  <defs>
                    <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--neon-blue)" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="var(--neon-blue)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" stroke="var(--text-secondary)" />
                  <YAxis stroke="var(--text-secondary)" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--panel-bg)', borderColor: 'var(--neon-blue)', borderRadius: '8px' }}
                    itemStyle={{ color: 'var(--neon-blue)' }}
                  />
                  <Area type="monotone" dataKey="cost" stroke="var(--neon-blue)" fillOpacity={1} fill="url(#colorCost)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
                Insufficient data for charting
              </div>
            )}
          </div>
        </div>

        {/* Notifications */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Bell size={18} /> Smart Alerts
          </h3>
          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {notifications.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)', textAlign: 'center', marginTop: '2rem' }}>All systems nominal.</p>
            ) : (
              notifications.map(notif => {
                const isCritical = notif.type === 'critical';
                const isWarning = notif.type === 'warning';
                
                let color = 'var(--neon-blue)';
                if (isCritical) color = 'var(--neon-red)';
                else if (isWarning) color = '#ffaa00'; // custom neon orange

                return (
                  <div 
                    key={notif.id} 
                    style={{ 
                      padding: '1rem', 
                      borderRadius: '8px', 
                      background: notif.isRead ? 'rgba(255,255,255,0.02)' : `rgba(${isCritical ? '255,42,42' : isWarning ? '255,170,0' : '0,243,255'}, 0.1)`,
                      borderLeft: `3px solid ${color}`,
                      cursor: notif.isRead ? 'default' : 'pointer'
                    }}
                    onClick={() => !notif.isRead && markAsRead(notif.id)}
                  >
                    <p style={{ fontSize: '0.9rem', color: notif.isRead ? 'var(--text-secondary)' : '#fff', margin: 0 }}>{notif.message}</p>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.5rem', display: 'block' }}>
                      {new Date(notif.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                )
              })
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
