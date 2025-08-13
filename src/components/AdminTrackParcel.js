import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from '../axios';
import io from 'socket.io-client';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
    iconUrl: require('leaflet/dist/images/marker-icon.png'),
    shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const socket = io('http://localhost:5000');

function AdminTrackParcel() {
    const { id } = useParams();
    const [location, setLocation] = useState(null);
    const token = localStorage.getItem('token');

    useEffect(() => {
        socket.emit('joinParcelRoom', id);
        socket.on('parcelLocationUpdate', (data) => {
            if (data.parcelId === id) {
                setLocation(data.location);
            }
        });

        return () => {
            socket.emit('leaveParcelRoom', id);
            socket.off('parcelLocationUpdate');
        };
    }, [id]);

    if (!location) return <p style={{ padding: '2rem' }}>Waiting for location data...</p>;

    return (
        <div style={{ padding: '2rem' }}>
            <h2 style={{ textAlign: 'center', color: '#fc6514' }}>🛰 Live Parcel Location</h2>
            <MapContainer
                center={[location.lat, location.lng]}
                zoom={15}
                style={{ height: '400px', width: '100%', marginTop: '1rem' }}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[location.lat, location.lng]}>
                    <Popup>📦 Parcel is here</Popup>
                </Marker>
            </MapContainer>
        </div>
    );
}

export default AdminTrackParcel;
