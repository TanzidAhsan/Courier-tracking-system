import React, { useEffect, useState } from 'react';
import axios from '../axios';
import './Dashboard.css';

function CustomerDashboard() {
  const [parcels, setParcels] = useState([]);
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    const fetchParcels = async () => {
      try {
        const res = await axios.get('/parcel', { headers });
        setParcels(res.data);
      } catch (err) {
        console.error(err);
        alert('Failed to load your parcels');
      }
    };
    fetchParcels();
  }, []);

  return (
      <div className="dashboard-container">
        <h2 className="dashboard-title">📬 My Parcels</h2>
        {parcels.length === 0 ? (
            <p className="no-parcels-msg">No parcels booked yet.</p>
        ) : (
            <table className="dashboard-table">
              <thead>
              <tr>
                <th>Pickup</th>
                <th>Delivery</th>
                <th>Status</th>
                <th>Assigned Agent</th>
              </tr>
              </thead>
              <tbody>
              {parcels.map(p => (
                  <tr key={p._id}>
                    <td>{p.pickupAddress}</td>
                    <td>{p.deliveryAddress}</td>
                    <td><span className={`status-pill status-${p.status.toLowerCase()}`}>{p.status}</span></td>
                    <td>{p.assignedAgentId?.name || 'Unassigned'}</td>
                  </tr>
              ))}
              </tbody>
            </table>
        )}
      </div>
  );
}

export default CustomerDashboard;
