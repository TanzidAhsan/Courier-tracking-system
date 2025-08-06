import React, { useEffect, useState } from 'react';
import axios from '../axios';
import { Link } from 'react-router-dom';

function ParcelList() {
  const [parcels, setParcels] = useState([]);
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    axios
        .get('/parcel', { headers })
        .then((res) => setParcels(res.data))
        .catch((err) => {
          console.error('Failed to fetch parcels:', err);
          alert('Could not load parcels.');
        });
  }, []);

  return (
      <div style={{ padding: '2rem', maxWidth: '700px', margin: '0 auto' }}>
        <h2 style={{ color: '#fc6514', marginBottom: '1rem' }}>📦 My Parcels</h2>
        {parcels.length === 0 ? (
            <p>No parcels booked yet.</p>
        ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
              <tr style={{ backgroundColor: '#fc6514', color: '#fff' }}>
                <th style={{ padding: '10px' }}>Pickup</th>
                <th>Delivery</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
              </thead>
              <tbody>
              {parcels.map((p) => (
                  <tr key={p._id} style={{ borderBottom: '1px solid #ddd' }}>
                    <td style={{ padding: '10px' }}>{p.pickupAddress}</td>
                    <td>{p.deliveryAddress}</td>
                    <td>{p.status}</td>
                    <td>
                      <Link to={`/track/${p._id}`} style={{ color: '#fc6514' }}>
                        Track
                      </Link>
                    </td>
                  </tr>
              ))}
              </tbody>
            </table>
        )}
      </div>
  );
}

export default ParcelList;
