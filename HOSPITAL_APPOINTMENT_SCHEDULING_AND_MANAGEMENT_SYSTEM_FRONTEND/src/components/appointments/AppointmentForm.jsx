import React, { useState, useEffect } from 'react';
import { appointmentService } from '../../services/appointmentService';
import { doctorService } from '../../services/doctorService';
import { patientService } from '../../services/patientService';

const AppointmentForm = ({ onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    patientId: '',
    doctorId: '',
    appointmentDate: '',
    appointmentTime: '',
    reason: ''
  });
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [error, setError] = useState('');
  const [slotAvailable, setSlotAvailable] = useState(null);
  const [checkingSlot, setCheckingSlot] = useState(false);
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    fetchPatients();
    fetchDoctors();
  }, []);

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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Reset slot availability when form changes
    setSlotAvailable(null);
    setError('');
  };

  const checkAvailability = async () => {
    if (!formData.doctorId || !formData.appointmentDate || !formData.appointmentTime) {
      setError('Please select doctor, date and time first');
      return;
    }

    setCheckingSlot(true);
    setError('');
    try {
      const result = await appointmentService.checkSlotAvailability(
        formData.doctorId,
        formData.appointmentDate,
        formData.appointmentTime
      );
      console.log('Availability check result:', result);
      setSlotAvailable(result.available);
      
      if (!result.available) {
        setError('This slot is already booked. Please choose another time.');
      }
    } catch (err) {
      console.error('Check availability error:', err);
      setError('Failed to check availability');
      setSlotAvailable(false);
    } finally {
      setCheckingSlot(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.patientId || !formData.doctorId || !formData.appointmentDate || !formData.appointmentTime) {
      setError('Please fill all required fields');
      return;
    }

    // Must check availability first
    if (slotAvailable === null) {
      setError('Please check slot availability first');
      return;
    }

    if (!slotAvailable) {
      setError('This slot is not available. Please choose another time or check availability again.');
      return;
    }

    setBooking(true);
    try {
      const appointmentData = {
        patientId: parseInt(formData.patientId),
        doctorId: parseInt(formData.doctorId),
        appointmentDate: formData.appointmentDate,
        appointmentTime: formData.appointmentTime,
        reason: formData.reason
      };
      
      console.log('Booking appointment:', appointmentData);
      await appointmentService.createAppointment(appointmentData);
      alert('Appointment booked successfully!');
      onSave();
    } catch (err) {
      console.error('Booking error:', err);
      const errorMsg = err.response?.data?.error || err.message || 'Failed to book appointment';
      setError(errorMsg);
      // Reset slot availability since booking failed
      setSlotAvailable(null);
    } finally {
      setBooking(false);
    }
  };

  return (
    <div className="card">
      <h2>Book New Appointment</h2>
      {error && <div className="error">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Select Patient *</label>
          <select
            name="patientId"
            value={formData.patientId}
            onChange={handleChange}
            className="form-control"
            required
          >
            <option value="">Select Patient</option>
            {patients.map(patient => (
              <option key={patient.id} value={patient.id}>
                {patient.firstName} {patient.lastName} - {patient.phoneNumber}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Select Doctor *</label>
          <select
            name="doctorId"
            value={formData.doctorId}
            onChange={handleChange}
            className="form-control"
            required
          >
            <option value="">Select Doctor</option>
            {doctors.map(doctor => (
              <option key={doctor.id} value={doctor.id}>
                Dr. {doctor.firstName} {doctor.lastName} - {doctor.specialization}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Appointment Date *</label>
          <input
            type="date"
            name="appointmentDate"
            value={formData.appointmentDate}
            onChange={handleChange}
            className="form-control"
            min={new Date().toISOString().split('T')[0]}
            required
          />
        </div>

        <div className="form-group">
          <label>Appointment Time *</label>
          <input
            type="time"
            name="appointmentTime"
            value={formData.appointmentTime}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="form-group">
          <label>Reason for Visit</label>
          <textarea
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            className="form-control"
            rows="3"
            placeholder="Describe symptoms or reason for appointment"
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <button
            type="button"
            onClick={checkAvailability}
            className="btn btn-primary"
            style={{ marginRight: '10px' }}
            disabled={checkingSlot || !formData.doctorId || !formData.appointmentDate || !formData.appointmentTime}
          >
            {checkingSlot ? 'Checking...' : 'Check Slot Availability'}
          </button>
          
          {slotAvailable === true && !error && (
            <span style={{ color: '#28a745', fontWeight: 'bold' }}>
              ✓ Slot is available! You can book.
            </span>
          )}
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={booking || slotAvailable !== true}
          >
            {booking ? 'Booking...' : 'Book Appointment'}
          </button>
          <button 
            type="button" 
            onClick={onCancel} 
            className="btn btn-danger"
            disabled={booking}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AppointmentForm;