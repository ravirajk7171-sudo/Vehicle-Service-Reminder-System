import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Plus } from 'lucide-react';

export default function ServiceHistory() {
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState('');
  const [services, setServices] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  
  const [formData, setFormData] = useState({
    serviceType: 'oil change',
    cost: 0,
    serviceDate: new Date().toISOString().split('T')[0],
    description: '',
    mileageAtService: 0
  });

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const res = await api.get('/vehicles');
        setVehicles(res.data);
        if (res.data.length > 0) {
          setSelectedVehicle(res.data[0].id);
        }
      } catch (error) {
        console.error(error);
      }
    };
    fetchVehicles();
  }, []);

  const fetchServices = async (vehicleId) => {
    try {
      const res = await api.get(`/services/vehicle/${vehicleId}`);
      setServices(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (selectedVehicle) {
      fetchServices(selectedVehicle);
      const vehicle = vehicles.find(v => v.id == selectedVehicle);
      if (vehicle) {
        setFormData(prev => ({ ...prev, mileageAtService: vehicle.currentMileage }));
      }
    }
  }, [selectedVehicle, vehicles]);

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/services', { ...formData, vehicleId: selectedVehicle });
      setShowAddModal(false);
      fetchServices(selectedVehicle);
      setFormData(prev => ({ ...prev, cost: 0, description: '' }));
    } catch (error) {
      alert('Failed to add service record: ' + (error.response?.data?.message || 'Unknown error'));
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.8rem' }}>Service <span className="text-gradient">Logs</span></h2>
        
        {vehicles.length > 0 && (
          <button className="neon-btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={() => setShowAddModal(true)}>
            <Plus size={18} /> Log Service
          </button>
        )}
      </div>

      {vehicles.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
          <p>Please register a vehicle first.</p>
        </div>
      ) : (
        <>
          <div style={{ marginBottom: '2rem' }}>
            <select 
              className="glass-input" 
              style={{ width: '300px', background: 'var(--panel-bg)', fontSize: '1.1rem' }}
              value={selectedVehicle}
              onChange={(e) => setSelectedVehicle(e.target.value)}
            >
              {vehicles.map(v => (
                <option key={v.id} value={v.id}>{v.name} ({v.regNumber})</option>
              ))}
            </select>
          </div>

          <div className="glass-panel" style={{ overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'rgba(255,255,255,0.05)' }}>
                  <th style={{ padding: '1rem', color: 'var(--neon-blue)', fontWeight: '600' }}>Date</th>
                  <th style={{ padding: '1rem', color: 'var(--neon-blue)', fontWeight: '600' }}>Type</th>
                  <th style={{ padding: '1rem', color: 'var(--neon-blue)', fontWeight: '600' }}>Mileage</th>
                  <th style={{ padding: '1rem', color: 'var(--neon-blue)', fontWeight: '600' }}>Cost</th>
                  <th style={{ padding: '1rem', color: 'var(--neon-blue)', fontWeight: '600' }}>Notes</th>
                </tr>
              </thead>
              <tbody>
                {services.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No service records found.</td>
                  </tr>
                ) : (
                  services.map(s => (
                    <tr key={s.id} style={{ borderTop: '1px solid var(--panel-border)' }}>
                      <td style={{ padding: '1rem' }}>{s.serviceDate}</td>
                      <td style={{ padding: '1rem', textTransform: 'capitalize' }}>{s.serviceType}</td>
                      <td style={{ padding: '1rem' }}>{s.mileageAtService}</td>
                      <td style={{ padding: '1rem', color: 'var(--neon-green)' }}>${s.cost.toFixed(2)}</td>
                      <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{s.description || '-'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Add Modal */}
      {showAddModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(5px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div className="glass-panel" style={{ width: '500px', padding: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Log Service Event</h3>
            <form onSubmit={handleAddSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.3rem' }}>Service Type</label>
                  <select className="glass-input" value={formData.serviceType} onChange={e => setFormData({...formData, serviceType: e.target.value})} style={{ background: '#1a1f35' }}>
                    <option value="oil change">Oil Change</option>
                    <option value="brake check">Brake Check</option>
                    <option value="full service">Full Service</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.3rem' }}>Date</label>
                  <input type="date" className="glass-input" value={formData.serviceDate} onChange={e => setFormData({...formData, serviceDate: e.target.value})} required style={{ colorScheme: 'dark' }} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.3rem' }}>Cost ($)</label>
                  <input type="number" step="0.01" className="glass-input" value={formData.cost} onChange={e => setFormData({...formData, cost: parseFloat(e.target.value)})} required />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.3rem' }}>Mileage at Service</label>
                  <input type="number" className="glass-input" value={formData.mileageAtService} onChange={e => setFormData({...formData, mileageAtService: parseInt(e.target.value)})} required />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.3rem' }}>Notes / Description</label>
                <textarea className="glass-input" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} style={{ resize: 'vertical', minHeight: '80px' }} />
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="submit" className="neon-btn" style={{ flex: 1 }}>Save Log</button>
                <button type="button" className="neon-btn secondary" style={{ flex: 1 }} onClick={() => setShowAddModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
