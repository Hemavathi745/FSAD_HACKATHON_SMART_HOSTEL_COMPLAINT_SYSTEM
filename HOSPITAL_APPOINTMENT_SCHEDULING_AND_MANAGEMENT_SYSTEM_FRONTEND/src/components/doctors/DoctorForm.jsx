import React, { useState, useEffect } from 'react';
import { doctorService } from '../../services/doctorService';

const DoctorForm = ({ doctor, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    specialization: '',
    qualification: '',
    availability: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (doctor) {
      setFormData({
        firstName: doctor.firstName || '',
        lastName: doctor.lastName || '',
        email: doctor.email || '',
        specialization: doctor.specialization || '',
        qualification: doctor.qualification || '',
        availability: doctor.availability || ''
      });
    }
  }, [doctor]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.specialization) {
      setError('Please fill all required fields');
      return;
    }

    try {
      if (doctor) {
        await doctorService.updateDoctor(doctor.id, formData);
        alert('Doctor updated successfully');
      } else {
        await doctorService.createDoctor(formData);
        alert('Doctor created successfully');
      }
      onSave();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save doctor');
    }
  };

  return (
    <div className="card">
      <h2>{doctor ? 'Edit Doctor' : 'Add New Doctor'}</h2>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>First Name *</label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="form-group">
          <label>Last Name *</label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="form-group">
          <label>Specialization *</label>
          <input
            type="text"
            name="specialization"
            value={formData.specialization}
            onChange={handleChange}
            className="form-control"
            required
            placeholder="e.g., Cardiologist, Neurologist, Pediatrician"
          />
        </div>

        <div className="form-group">
          <label>Qualification</label>
          <input
            type="text"
            name="qualification"
            value={formData.qualification}
            onChange={handleChange}
            className="form-control"
            placeholder="e.g., MBBS, MD, PhD"
          />
        </div>

        <div className="form-group">
          <label>Availability</label>
          <input
            type="text"
            name="availability"
            value={formData.availability}
            onChange={handleChange}
            className="form-control"
            placeholder="e.g., Mon-Fri 9AM-5PM"
          />
        </div>

        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          <button type="submit" className="btn btn-primary">
            {doctor ? 'Update' : 'Create'}
          </button>
          <button type="button" onClick={onCancel} className="btn btn-danger">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default DoctorForm;