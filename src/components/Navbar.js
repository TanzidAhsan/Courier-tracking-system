import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem('role');
  const token = localStorage.getItem('token');

  const logout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="navbar-logo" aria-label="Homepage">
          📦 MyCourier
        </Link>
      </div>

      <div className="navbar-center">
        {!token && (
          <>
            <Link to="/" className="nav-link" aria-current="page">Login</Link>
            <Link to="/register" className="nav-link">Register</Link>
          </>
        )}

        {role === 'admin' && <Link to="/dashboard" className="nav-link">Admin Panel</Link>}
        {role === 'customer' && <Link to="/customer" className="nav-link">Customer Dashboard</Link>}
        {role === 'agent' && <Link to="/agent" className="nav-link">Agent Dashboard</Link>}

        {token && (
          <>
            <Link to="/book" className="nav-link">Book</Link>
            <Link to="/parcels" className="nav-link">Parcels</Link>
          </>
        )}
      </div>

      <div className="navbar-right">
        {token && (
          <button className="logout-btn" onClick={logout} aria-label="Logout">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
