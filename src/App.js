import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './Pages/Login';
import Register from './Pages/Register';
import Dashboard from './Pages/Dashboard';
import BookParcel from './Pages/BookParcel';
import TrackParcel from './Pages/TrackParcel';
import ParcelList from './Pages/ParcelList';
import AgentDashboard from './Pages/AgentDashboard';
import AdminTrackParcel from './components/AdminTrackParcel';
import CustomerDashboard from "./Pages/CustomerDashboard";
import TrackParcelMap from './Pages/TrackParcelMap';
import 'leaflet/dist/leaflet.css';


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute roles={['admin']}>
              <Dashboard />
            </ProtectedRoute>
          }
        />
          <Route path="/admin/track/:id" element={<AdminTrackParcel />} />


          <Route
          path="/book"
          element={
            <ProtectedRoute roles={['customer']}>
              <BookParcel />
            </ProtectedRoute>
          }
        />

        <Route
          path="/parcels"
          element={
            <ProtectedRoute roles={['admin', 'customer', 'agent']}>
              <ParcelList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/track/:parcelId"
          element={
            <ProtectedRoute roles={['admin', 'customer', 'agent']}>
              <TrackParcel />
            </ProtectedRoute>
          }
        />
          <Route path="/customer" element={<CustomerDashboard />} />

          <Route path="/track/:id" element={<TrackParcelMap />} />


          <Route
          path="/agent"
          element={
            <ProtectedRoute roles={['agent']}>
              <AgentDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
