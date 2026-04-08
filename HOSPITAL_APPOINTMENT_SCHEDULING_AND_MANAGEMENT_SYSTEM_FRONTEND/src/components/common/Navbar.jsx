import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div style={{ fontSize: '20px', fontWeight: 'bold' }}>
        🏥 Hospital Management System
      </div>
      <div>
        <Link to="/" style={{ fontWeight: location.pathname === '/' ? 'bold' : 'normal' }}>
          Dashboard
        </Link>
        <Link to="/patients" style={{ fontWeight: location.pathname === '/patients' ? 'bold' : 'normal' }}>
          Patients
        </Link>
        <Link to="/doctors" style={{ fontWeight: location.pathname === '/doctors' ? 'bold' : 'normal' }}>
          Doctors
        </Link>
        <Link to="/appointments" style={{ fontWeight: location.pathname === '/appointments' ? 'bold' : 'normal' }}>
          Appointments
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;