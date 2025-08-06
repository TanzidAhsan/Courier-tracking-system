// Register.js
import React, { useState } from 'react';
import axios from '../axios';
import './Auth.css';

function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'customer' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/register', form);
      alert('Registered successfully! Please login.');
    } catch {
      alert('Registration failed. Please try again.');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">📝 Register</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            required
            autoComplete="name"
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            required
            autoComplete="email"
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            required
            autoComplete="new-password"
          />
          <select name="role" onChange={handleChange} className="auth-select" defaultValue="customer">
            <option value="customer">Customer</option>
            <option value="admin">Admin</option>
            <option value="agent">Agent</option>
          </select>
          <button type="submit" className="auth-btn">Register</button>
        </form>
      </div>
    </div>
  );
}

export default Register;
