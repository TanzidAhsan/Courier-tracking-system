import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { useParams } from 'react-router-dom';
import axios from '../axios';
import io from 'socket.io-client';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet default icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl:
        'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl:
        'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const socket = io('http://localhost:5000'); // Update if hosted elsewhere

function TrackParcelMap() {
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

        // Socket Join
        socket.emit('joinParcelRoom', id);
        socket.on('parcelLocationUpdate', (data) => {
            if (data.parcelId === id) setLocation(data.location);
        });

        return () => {
            socket.emit('leaveParcelRoom', id);
            socket.off('parcelLocationUpdate');
        };
    }, [id]);

    if (!parcel) return <p style={{ padding: '2rem' }}>Loading parcel info...</p>;

    return (
        <div style={{ padding: '2rem' }}>
            <h2 style={{ color: '#fc6514', marginBottom: '1rem' }}>📍 Live Parcel Tracking Map</h2>

            <div style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>
                <p><strong>Parcel ID:</strong> {parcel._id}</p>
                <p><strong>Pickup:</strong> {parcel.pickupAddress}</p>
                <p><strong>Delivery:</strong> {parcel.deliveryAddress}</p>
                <p><strong>Status:</strong> {parcel.status}</p>
                <p><strong>Agent:</strong> {parcel.assignedAgentId?.name || 'Not assigned'}</p>
            </div>

            {location ? (
                <MapContainer center={[location.lat, location.lng]} zoom={15} style={{ height: '400px', width: '100%' }}>
                    <TileLayer
                        attribution='&copy; OpenStreetMap'
                        url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
                    />
                    <Marker position={[location.lat, location.lng]}>
                        <Popup>
                            🚚 Your parcel is here<br />
                            Lat: {location.lat.toFixed(4)}, Lng: {location.lng.toFixed(4)}
                        </Popup>
                    </Marker>
                </MapContainer>
            ) : (
                <p style={{ color: '#888' }}>Waiting for location updates...</p>
            )}
        </div>
    );
}

export default TrackParcelMap;
