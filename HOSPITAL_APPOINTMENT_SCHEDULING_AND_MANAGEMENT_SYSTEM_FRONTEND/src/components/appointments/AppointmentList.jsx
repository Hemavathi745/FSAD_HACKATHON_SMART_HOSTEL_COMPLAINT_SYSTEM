import React, { useState, useEffect } from 'react';
import { appointmentService } from '../../services/appointmentService';
import { doctorService } from '../../services/doctorService';
import { patientService } from '../../services/patientService';

const AppointmentList = ({ refresh }) => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterValue, setFilterValue] = useState('');
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetchAppointments();
    fetchPatients();
    fetchDoctors();
  }, [refresh]);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const data = await appointmentService.getAllAppointments();
      console.log('Appointments:', data);
      setAppointments(data);
      setError('');
    } catch (err) {
      setError('Failed to fetch appointments');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchPatients = async () => {
    try {
      const data = await patientService.getAllPatients();
      setPatients(data);
    } catch (err) {
      console.error('Failed to fetch patients', err);
    }
  };

  const fetchDoctors = async () => {
    try {
      const data = await doctorService.getAllDoctors();
      setDoctors(data);
    } catch (err) {
      console.error('Failed to fetch doctors', err);
    }
  };

  const handleCancel = async (id) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      try {
        await appointmentService.cancelAppointment(id);
        fetchAppointments();
        alert('Appointment cancelled successfully');
      } catch (err) {
        setError('Failed to cancel appointment');
      }
    }
  };

  const handleComplete = async (id) => {
    if (window.confirm('Mark this appointment as completed?')) {
      try {
        await appointmentService.completeAppointment(id);
        fetchAppointments();
        alert('Appointment completed successfully');
      } catch (err) {
        setError('Failed to complete appointment');
      }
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

  if (loading) return <div className="card">Loading appointments...</div>;

  return (
    <div className="card">
      <div style={{ marginBottom: '20px' }}>
        <h2>Appointment List</h2>
      </div>

      {error && <div className="error">{error}</div>}

      {appointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Specialization</th>
              <th>Date</th>
              <th>Time</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appointment) => (
              <tr key={appointment.id}>
                <td>{appointment.id}</td>
                <td>{appointment.patientName || 'Unknown'}</td>
                <td>{appointment.doctorName || 'Unknown'}</td>
                <td>{appointment.doctorSpecialization || '-'}</td>
                <td>{appointment.appointmentDate}</td>
                <td>{appointment.appointmentTime}</td>
                <td>{appointment.reason || '-'}</td>
                <td>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    backgroundColor: getStatusColor(appointment.status),
                    color: 'white',
                    fontSize: '12px'
                  }}>
                    {appointment.status}
                  </span>
                </td>
                <td>
                  {appointment.status === 'SCHEDULED' && (
                    <>
                      <button
                        onClick={() => handleComplete(appointment.id)}
                        className="btn btn-success"
                        style={{ marginRight: '5px', fontSize: '12px', padding: '5px 10px' }}
                      >
                        Complete
                      </button>
                      <button
                        onClick={() => handleCancel(appointment.id)}
                        className="btn btn-danger"
                        style={{ fontSize: '12px', padding: '5px 10px' }}
                      >
                        Cancel
                      </button>
                    </>
                  )}
                  {appointment.status === 'COMPLETED' && (
                    <span style={{ color: '#28a745' }}>✓ Completed</span>
                  )}
                  {appointment.status === 'CANCELLED' && (
                    <span style={{ color: '#dc3545' }}>✗ Cancelled</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AppointmentList;