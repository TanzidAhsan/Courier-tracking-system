import React, { useEffect, useState } from 'react';
import axios from '../axios';
import { CSVLink } from 'react-csv';
import { Link } from 'react-router-dom';
import './Dashboard.css';

function AdminDashboard() {
  const [metrics, setMetrics] = useState({});
  const [parcels, setParcels] = useState([]);
  const [agents, setAgents] = useState({});
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [metricsRes, parcelsRes, agentsRes] = await Promise.all([
          axios.get('/admin/dashboard', { headers }),
          axios.get('/parcel', { headers }),
          axios.get('/agents', { headers }),
        ]);
        setMetrics(metricsRes.data);
        setParcels(parcelsRes.data);
        const agentMap = {};
        agentsRes.data.forEach(a => agentMap[a._id] = a.name);
        setAgents(agentMap);
      } catch (err) {
        console.error(err);
        alert('Failed to fetch admin data.');
      }
    };
    fetchData();
  }, []);

  const assignAgent = async (parcelId, agentId) => {
    if (!agentId || agentId === "Assign...") return;
    try {
      await axios.put(`/parcel/${parcelId}/assign`, { agentId }, { headers });
      alert('Agent assigned successfully');
      window.location.reload();
    } catch (err) {
      alert('Failed to assign agent');
    }
  };

  const csvHeaders = [
    { label: 'Pickup Address', key: 'pickupAddress' },
    { label: 'Delivery Address', key: 'deliveryAddress' },
    { label: 'Status', key: 'status' },
    { label: 'Payment', key: 'payment' },
    { label: 'Assigned Agent', key: 'assignedAgentId.name' },
  ];

  return (
      <div className="dashboard-container">
        <h2 className="dashboard-title">📊 Admin Dashboard</h2>

        <div className="stats">
          <div className="stat-card">
            <h4>Total Parcels</h4>
            <p>{metrics.totalParcels || 0}</p>
          </div>
          <div className="stat-card">
            <h4>COD Amount (৳)</h4>
            <p>{metrics.codAmount || 0}</p>
          </div>
          <div className="stat-card">
            <h4>Failed Deliveries</h4>
            <p>{metrics.failedDeliveries || 0}</p>
          </div>
        </div>

        <div className="csv-export-wrapper">
          <CSVLink
              data={parcels}
              headers={csvHeaders}
              filename="parcels_report.csv"
              className="csv-link"
          >
            📥 Export as CSV
          </CSVLink>
        </div>

        <section>
          <h3>📦 Unassigned Parcels</h3>
          <table className="dashboard-table">
            <thead>
            <tr>
              <th>Pickup</th>
              <th>Delivery</th>
              <th>Status</th>
              <th>Assign Agent</th>
            </tr>
            </thead>
            <tbody>
            {parcels.filter(p => !p.assignedAgentId).map(p => (
                <tr key={p._id}>
                  <td>{p.pickupAddress}</td>
                  <td>{p.deliveryAddress}</td>
                  <td><span className={`status-pill status-${p.status.toLowerCase()}`}>{p.status}</span></td>
                  <td>
                    <select
                        onChange={e => assignAgent(p._id, e.target.value)}
                        defaultValue="Assign..."
                        aria-label={`Assign agent for parcel ${p._id}`}
                    >
                      <option disabled>Assign...</option>
                      {Object.entries(agents).map(([id, name]) => (
                          <option key={id} value={id}>{name}</option>
                      ))}
                    </select>
                  </td>
                </tr>
            ))}
            </tbody>
          </table>
        </section>

        <section className="tracking-section">
          <h3>🗺️ Track Active Parcels</h3>
          <ul className="tracking-list">
            {parcels.filter(p => p.assignedAgentId).map(p => (
                <li key={p._id} className="tracking-item">
                  <strong>{p.pickupAddress}</strong> ➡ <strong>{p.deliveryAddress}</strong>
                  <span className={`status-pill status-${p.status.toLowerCase()}`}>{p.status}</span>
                  <span className="agent-name">Agent: {agents[p.assignedAgentId?._id || p.assignedAgentId] || 'Unknown'}</span>
                  <Link to={`/admin/track/${p._id}`} className="track-link">Track on Map</Link>
                </li>
            ))}
          </ul>
        </section>
      </div>
  );
}

export default AdminDashboard;
