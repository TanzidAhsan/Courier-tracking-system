import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from '../axios';
import io from 'socket.io-client';

const socket = io('http://localhost:5000'); // update if hosted elsewhere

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
        <div style={styles.container}>
            <h2 style={styles.heading}>📍 Parcel Tracking</h2>
            <div style={styles.card}>
                <p><strong>Parcel ID:</strong> {parcel._id}</p>
                <p><strong>Pickup:</strong> {parcel.pickupAddress}</p>
                <p><strong>Delivery:</strong> {parcel.deliveryAddress}</p>
                <p><strong>Status:</strong> {parcel.status}</p>
                <p><strong>Assigned Agent:</strong> {parcel.assignedAgentId?.name || 'Not assigned'}</p>
                {location && (
                    <p style={{ color: '#fc6514' }}>
                        🚚 Live Location: lat {location.lat.toFixed(4)}, lng {location.lng.toFixed(4)}
                    </p>
                )}
            </div>
        </div>
    );
}

const styles = {
    container: {
        padding: '2rem',
        maxWidth: '600px',
        margin: '0 auto',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    heading: {
        color: '#fc6514',
        textAlign: 'center',
        marginBottom: '1rem',
    },
    card: {
        background: '#fff',
        padding: '1.5rem',
        borderRadius: '10px',
        boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
        fontSize: '1.05rem',
        lineHeight: '1.7rem',
    },
};

export default TrackParcel;
