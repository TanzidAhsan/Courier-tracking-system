import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from '../axios';
import io from 'socket.io-client';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icon in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const socket = io('http://localhost:5000'); // Update if hosted elsewhere

function TrackParcel() {
  const { id } = useParams();
  const [parcel, setParcel] = useState(null);
  const [location, setLocation] = useState(null);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchParcel = async () => {
      try {
        const res = await axios.get('/parcel', {
          headers: { Authorization: `Bearer ${token}` },
        });

        const found = res.data.find((p) => p._id === id);
        if (found) setParcel(found);
        else alert('Parcel not found.');
      } catch (error) {
        console.error(error);
        alert('Error fetching parcel.');
      }
    };

    fetchParcel();

    socket.emit('joinParcelRoom', id);
    socket.on('parcelLocationUpdate', (data) => {
      if (data.parcelId === id) setLocation(data.location);
    });

    return () => {
      socket.emit('leaveParcelRoom', id);
      socket.off('parcelLocationUpdate');
    };
  }, [id, token]);

  if (!parcel) return <p style={styles.loading}>Loading parcel info...</p>;

  return (
      <div style={styles.container}>
        <h2 style={styles.heading}>📍 Parcel Tracking</h2>
        <div style={styles.card}>
          <p><strong>Parcel ID:</strong> {parcel._id}</p>
          <p><strong>Pickup:</strong> {parcel.pickupAddress}</p>
          <p><strong>Delivery:</strong> {parcel.deliveryAddress}</p>
          <p><strong>Status:</strong> {parcel.status}</p>
          <p><strong>Assigned Agent:</strong> {parcel.assignedAgentId?.name || 'Not assigned'}</p>
          {location && (
              <div style={{ marginTop: '1rem' }}>
                <p style={{ color: '#fc6514', fontWeight: 'bold' }}>
                  🚚 Live Location: lat {location.lat.toFixed(4)}, lng {location.lng.toFixed(4)}
                </p>
                <MapContainer
                    center={[location.lat, location.lng]}
                    zoom={16}
                    scrollWheelZoom={false}
                    style={{ height: '300px', width: '100%', marginTop: '1rem', borderRadius: '10px' }}
                >
                  <TileLayer
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      attribution="&copy; OpenStreetMap contributors"
                  />
                  <Marker position={[location.lat, location.lng]}>
                    <Popup>Parcel is here 🛵</Popup>
                  </Marker>
                </MapContainer>
              </div>
          )}
        </div>
      </div>
  );
}

const styles = {
  container: {
    padding: '2rem',
    maxWidth: '650px',
    margin: '0 auto',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  heading: {
    color: '#fc6514',
    textAlign: 'center',
    marginBottom: '1.5rem',
  },
  card: {
    background: '#fff',
    padding: '1.5rem',
    borderRadius: '10px',
    boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
    fontSize: '1.05rem',
    lineHeight: '1.6rem',
  },
  loading: {
    padding: '2rem',
    fontSize: '1.2rem',
    textAlign: 'center',
  },
};

export default TrackParcel;
