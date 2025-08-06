import React, { useState } from 'react';
import axios from '../axios';

function BookParcel() {
    const [form, setForm] = useState({
        pickupAddress: '',
        deliveryAddress: '',
        size: '',
        type: '',
        payment: 'prepaid',
    });

    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleBook = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/parcel', form, { headers });
            alert('✅ Parcel booked successfully!');
            setForm({
                pickupAddress: '',
                deliveryAddress: '',
                size: '',
                type: '',
                payment: 'prepaid',
            });
        } catch (error) {
            console.error(error);
            alert('❌ Booking failed. Please login as customer and try again.');
        }
    };

    const inputStyle = {
        width: '100%',
        padding: '12px 15px',
        margin: '8px 0',
        borderRadius: '6px',
        border: '1.5px solid #ccc',
        fontSize: '1rem',
        boxSizing: 'border-box',
        transition: 'border-color 0.3s ease',
    };

    return (
        <div
            style={{
                maxWidth: '480px',
                margin: '40px auto',
                padding: '30px',
                boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
                borderRadius: '10px',
                backgroundColor: '#fff',
                fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
            }}
        >
            <h2 style={{ textAlign: 'center', color: '#fc6514', marginBottom: '25px' }}>
                🚀 Book Your Parcel
            </h2>
            <form onSubmit={handleBook}>
                {[
                    ['pickupAddress', 'Pickup Address'],
                    ['deliveryAddress', 'Delivery Address'],
                    ['size', 'Parcel Size (e.g., Small, Medium)'],
                    ['type', 'Parcel Type (e.g., Documents, Electronics)'],
                ].map(([field, label]) => (
                    <div key={field}>
                        <label htmlFor={field} style={{ fontWeight: '600', color: '#555' }}>
                            {label}
                        </label>
                        <input
                            id={field}
                            name={field}
                            value={form[field]}
                            onChange={handleChange}
                            placeholder={`Enter ${label.toLowerCase()}`}
                            required
                            style={inputStyle}
                            onFocus={(e) => (e.target.style.borderColor = '#fc6514')}
                            onBlur={(e) => (e.target.style.borderColor = '#ccc')}
                        />
                    </div>
                ))}

                <label htmlFor="payment" style={{ fontWeight: '600', color: '#555' }}>
                    Payment Method
                </label>
                <select
                    id="payment"
                    name="payment"
                    value={form.payment}
                    onChange={handleChange}
                    style={{ ...inputStyle, cursor: 'pointer' }}
                >
                    <option value="prepaid">Prepaid</option>
                    <option value="cod">Cash on Delivery (COD)</option>
                </select>

                <button
                    type="submit"
                    style={{
                        marginTop: '20px',
                        width: '100%',
                        padding: '14px',
                        backgroundColor: '#fc6514',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '8px',
                        fontSize: '1.1rem',
                        fontWeight: '700',
                        cursor: 'pointer',
                        boxShadow: '0 4px 8px rgba(252, 101, 20, 0.4)',
                        transition: 'background-color 0.3s ease',
                    }}
                >
                    Book Parcel
                </button>
            </form>
        </div>
    );
}

export default BookParcel;
