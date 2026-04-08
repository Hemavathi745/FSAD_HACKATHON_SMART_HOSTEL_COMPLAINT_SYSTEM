import React, { useState, useEffect } from 'react';
import { patientService } from '../../services/patientService';
import { doctorService } from '../../services/doctorService';
import { appointmentService } from '../../services/appointmentService';

const DashboardList = ({ refresh }) => {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAllData();
  }, [refresh]);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      setError('');
      
      const [patientsData, doctorsData, appointmentsData] = await Promise.all([
        patientService.getAllPatients(),
        doctorService.getAllDoctors(),
        appointmentService.getAllAppointments()
      ]);
      
      setPatients(patientsData || []);
      setDoctors(doctorsData || []);
      setAppointments(appointmentsData || []);
      
    } catch (err) {
      console.error('Failed to fetch dashboard data', err);
      setError('Failed to load data. Make sure backend is running on port 8080');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'SCHEDULED': return '#ffc107';
      case 'COMPLETED': return '#28a745';
      case 'CANCELLED': return '#dc3545';
      default: return '#6c757d';
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'SCHEDULED': return 'Scheduled';
      case 'COMPLETED': return 'Completed';
      case 'CANCELLED': return 'Cancelled';
      default: return status || 'Unknown';
    }
  };

  // Stats calculations
  const totalPatients = patients.length;
  const totalDoctors = doctors.length;
  const totalAppointments = appointments.length;
  const upcomingAppointments = appointments.filter(a => a.status === 'SCHEDULED').length;

  if (loading) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
        <h3>📊 Loading Dashboard Data...</h3>
        <p>Please wait while we fetch the latest information.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card">
        <div className="error" style={{ padding: '20px', textAlign: 'center' }}>
          <p>❌ {error}</p>
          <button onClick={fetchAllData} className="btn btn-primary">Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Statistics Cards */}
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3 style={{ color: '#007bff' }}>{totalPatients}</h3>
          <p>Total Patients</p>
          <small>Registered in system</small>
        </div>
        <div className="stat-card">
          <h3 style={{ color: '#28a745' }}>{totalDoctors}</h3>
          <p>Total Doctors</p>
          <small>Available specialists</small>
        </div>
        <div className="stat-card">
          <h3 style={{ color: '#ffc107' }}>{totalAppointments}</h3>
          <p>Total Appointments</p>
          <small>All time bookings</small>
        </div>
        <div className="stat-card">
          <h3 style={{ color: '#dc3545' }}>{upcomingAppointments}</h3>
          <p>Upcoming</p>
          <small>Scheduled appointments</small>
        </div>
      </div>

      {/* Patients List */}
      <div className="card">
        <h2>📋 Patient List</h2>
        <p>Total Patients: <strong>{totalPatients}</strong></p>
        
        {patients.length === 0 ? (
          <p>No patients found. Click "Patients" tab to add one.</p>
        ) : (
          <table className="table">
            <thead>
              <tr style={{ backgroundColor: '#f8f9fa' }}>
                <th>Patient ID</th>
                <th>Full Name</th>
                <th>Email</th>
                <th>Phone Number</th>
                <th>Gender</th>
              </tr>
            </thead>
            <tbody>
              {patients.slice(0, 5).map((patient) => (
                <tr key={patient.id}>
                  <td><strong>#{patient.id}</strong></td>
                  <td>{patient.firstName} {patient.lastName}</td>
                  <td>{patient.email}</td>
                  <td>{patient.phoneNumber}</td>
                  <td>{patient.gender || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {patients.length > 5 && (
          <p style={{ textAlign: 'center', marginTop: '10px' }}>
            <small>Showing 5 of {patients.length} patients. <a href="/patients">View all →</a></small>
          </p>
        )}
      </div>

      {/* Doctors List */}
      <div className="card">
        <h2>👨‍⚕️ Doctor List</h2>
        <p>Total Doctors: <strong>{totalDoctors}</strong></p>
        
        {doctors.length === 0 ? (
          <p>No doctors found. Click "Doctors" tab to add one.</p>
        ) : (
          <table className="table">
            <thead>
              <tr style={{ backgroundColor: '#f8f9fa' }}>
                <th>Doctor ID</th>
                <th>Doctor Name</th>
                <th>Specialization</th>
                <th>Email</th>
                <th>Availability</th>
              </tr>
            </thead>
            <tbody>
              {doctors.slice(0, 5).map((doctor) => (
                <tr key={doctor.id}>
                  <td><strong>#{doctor.id}</strong></td>
                  <td>Dr. {doctor.firstName} {doctor.lastName}</td>
                  <td><span style={{ backgroundColor: '#e8f4fd', padding: '4px 8px', borderRadius: '4px' }}>{doctor.specialization}</span></td>
                  <td>{doctor.email}</td>
                  <td>{doctor.availability || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {doctors.length > 5 && (
          <p style={{ textAlign: 'center', marginTop: '10px' }}>
            <small>Showing 5 of {doctors.length} doctors. <a href="/doctors">View all →</a></small>
          </p>
        )}
      </div>

      {/* Appointments List */}
      <div className="card">
        <h2>📅 Appointment List</h2>
        <p>Total Appointments: <strong>{totalAppointments}</strong></p>
        
        {appointments.length === 0 ? (
          <p>No appointments found. Click "Appointments" tab to book one.</p>
        ) : (
          <table className="table">
            <thead>
              <tr style={{ backgroundColor: '#f8f9fa' }}>
                <th>Appt ID</th>
                <th>Patient ID</th>
                <th>Patient Name</th>
                <th>Doctor ID</th>
                <th>Doctor Name</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Reason</th>
              </tr>
            </thead>
            <tbody>
              {appointments.slice(0, 5).map((appointment) => (
                <tr key={appointment.id}>
                  <td><strong>#{appointment.id}</strong></td>
                  <td>#{appointment.patientId || '-'}</td>
                  <td>{appointment.patientName || '-'}</td>
                  <td>#{appointment.doctorId || '-'}</td>
                  <td>{appointment.doctorName || '-'}</td>
                  <td>{appointment.appointmentDate}</td>
                  <td>{appointment.appointmentTime}</td>
                  <td>
                    <span style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      backgroundColor: getStatusColor(appointment.status),
                      color: 'white',
                      fontSize: '11px',
                      fontWeight: 'bold'
                    }}>
                      {getStatusText(appointment.status)}
                    </span>
                  </td>
                  <td>{appointment.reason?.substring(0, 30) || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {appointments.length > 5 && (
          <p style={{ textAlign: 'center', marginTop: '10px' }}>
            <small>Showing 5 of {appointments.length} appointments. <a href="/appointments">View all →</a></small>
          </p>
        )}
      </div>
    </div>
  );
};

export default DashboardList;