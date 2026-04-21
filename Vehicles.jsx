import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Plus, Download, Car } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const { user } = useAuth();
  
  const [formData, setFormData] = useState({
    name: '',
    model: '',
    fuelType: 'Petrol',
    regNumber: '',
    currentMileage: 0
  });

  const fetchVehicles = async () => {
    try {
      const res = await api.get('/vehicles');
      setVehicles(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/vehicles', formData);
      setShowAddModal(false);
      fetchVehicles();
      setFormData({ name: '', model: '', fuelType: 'Petrol', regNumber: '', currentMileage: 0 });
    } catch (error) {
      alert('Failed to add vehicle: ' + (error.response?.data?.message || 'Unknown error'));
    }
  };

  const downloadReport = async (vehicleId) => {
    try {
      const response = await api.get(`/reports/vehicle/${vehicleId}`, {
        responseType: 'blob',
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `vehicle_report_${vehicleId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
    } catch (error) {
      console.error('Report download failed', error);
      alert('Failed to generate report.');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.8rem' }}>My <span className="text-gradient">Fleet</span></h2>
        <button className="neon-btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={() => setShowAddModal(true)}>
          <Plus size={18} /> Register Vehicle
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {vehicles.map(v => (
          <div key={v.id} className="glass-panel" style={{ padding: '1.5rem', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '-20px', right: '-20px', opacity: 0.05 }}>
              <Car size={150} />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--neon-blue)' }}>{v.name}</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>{v.model} &bull; {v.regNumber}</p>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Fuel:</span>
              <span>{v.fuelType}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Mileage:</span>
              <span style={{ color: 'var(--neon-purple)', fontWeight: 'bold' }}>{v.currentMileage} miles</span>
            </div>

            <button 
              onClick={() => downloadReport(v.id)}
              className="neon-btn secondary" 
              style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
            >
              <Download size={16} /> Generate Report
            </button>
          </div>
        ))}
      </div>

      {vehicles.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
          <p>No vehicles found in your fleet.</p>
        </div>
      )}

      {/* Add Modal */}
      {showAddModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(5px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div className="glass-panel" style={{ width: '500px', padding: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Register New Vehicle</h3>
            <form onSubmit={handleAddSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.3rem' }}>Vehicle Name</label>
                <input className="glass-input" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required placeholder="e.g. Daily Commuter" />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.3rem' }}>Model</label>
                <input className="glass-input" value={formData.model} onChange={e => setFormData({...formData, model: e.target.value})} required placeholder="e.g. Tesla Model 3" />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.3rem' }}>Reg Number</label>
                  <input className="glass-input" value={formData.regNumber} onChange={e => setFormData({...formData, regNumber: e.target.value})} required />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.3rem' }}>Fuel Type</label>
                  <select className="glass-input" value={formData.fuelType} onChange={e => setFormData({...formData, fuelType: e.target.value})} style={{ background: '#1a1f35' }}>
                    <option>Petrol</option>
                    <option>Diesel</option>
                    <option>Electric</option>
                    <option>Hybrid</option>
                  </select>
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.3rem' }}>Current Mileage</label>
                <input type="number" className="glass-input" value={formData.currentMileage} onChange={e => setFormData({...formData, currentMileage: parseInt(e.target.value)})} required />
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="submit" className="neon-btn" style={{ flex: 1 }}>Save</button>
                <button type="button" className="neon-btn secondary" style={{ flex: 1 }} onClick={() => setShowAddModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
