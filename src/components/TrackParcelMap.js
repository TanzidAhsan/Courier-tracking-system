import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import axios from '../axios';

const icon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
    iconSize: [35, 35]
});

function TrackParcelMap({ parcelId }) {
    const [coords, setCoords] = useState([]);

    useEffect(() => {
        const interval = setInterval(() => {
            axios.get(`/api/parcel/${parcelId}/simulate-route`).then(res => {
                setCoords(prev => [...prev, res.data]);
            });
        }, 1500);

        return () => clearInterval(interval);
    }, [parcelId]);

    return (
        <MapContainer center={[23.8103, 90.4125]} zoom={13} style={{ height: '400px', width: '100%' }}>
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {coords.length > 0 && <Marker position={coords[coords.length - 1]} icon={icon} />}
            <Polyline positions={coords} color="orange" />
        </MapContainer>
    );
}

export default TrackParcelMap;