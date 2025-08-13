import React, { useEffect, useState } from 'react';
import axios from '../axios';
import './Dashboard.css';

function AgentDashboard() {
  const [parcels, setParcels] = useState([]);
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    async function fetchParcels() {
      try {
        const res = await axios.get('/agent/parcels', { headers });
        setParcels(res.data);
      } catch (err) {
        console.error(err);
        alert('Failed to fetch assigned parcels.');
      }
    }
    fetchParcels();
  }, []);

  const updateStatus = async (parcelId, status) => {
    if (!status) return;
    try {
      await axios.put(`/parcel/${parcelId}/status`, { status }, { headers });
      alert('Status updated');
      window.location.reload();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  return (
      <div className="agent-dashboard">
        <h2 className="agent-title">🚚 Agent Dashboard</h2>

        <table className="agent-table" aria-label="Assigned Parcels Table">
          <thead>
          <tr>
            <th>Pickup</th>
            <th>Delivery</th>
            <th>Status</th>
            <th>Change Status</th>
          </tr>
          </thead>
          <tbody>
          {parcels.length === 0 ? (
              <tr>
                <td colSpan="4" className="no-parcels">No parcels assigned yet.</td>
              </tr>
          ) : (
              parcels.map(p => (
                  <tr key={p._id}>
                    <td>{p.pickupAddress}</td>
                    <td>{p.deliveryAddress}</td>
                    <td><span className={`status-pill status-${p.status.toLowerCase()}`}>{p.status}</span></td>
                    <td>
                      <select
                          onChange={e => updateStatus(p._id, e.target.value)}
                          defaultValue=""
                          aria-label={`Update status for parcel from ${p.pickupAddress} to ${p.deliveryAddress}`}
                      >
                        <option value="">Update</option>
                        <option value="picked_up">Picked Up</option>
                        <option value="in_transit">In Transit</option>
                        <option value="delivered">Delivered</option>
                        <option value="failed">Failed</option>
                      </select>
                    </td>
                  </tr>
              ))
          )}
          </tbody>
        </table>
      </div>
  );
}

export default AgentDashboard;
