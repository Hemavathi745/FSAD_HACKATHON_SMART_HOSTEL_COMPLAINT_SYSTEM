import React, { useState, useEffect } from 'react';
import { doctorService } from '../../services/doctorService';

const DoctorList = ({ onEdit, refresh }) => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [specializations, setSpecializations] = useState([]);
  const [selectedSpecialization, setSelectedSpecialization] = useState('');

  useEffect(() => {
    fetchDoctors();
    fetchSpecializations();
  }, [refresh]);

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const data = await doctorService.getAllDoctors();
      setDoctors(data);
      setError('');
    } catch (err) {
      setError('Failed to fetch doctors');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchSpecializations = async () => {
    try {
      const data = await doctorService.getAllSpecializations();
      setSpecializations(data);
    } catch (err) {
      console.error('Failed to fetch specializations', err);
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete doctor: ${name}?`)) {
      try {
        await doctorService.deleteDoctor(id);
        fetchDoctors();
        alert('Doctor deleted successfully');
      } catch (err) {
        setError('Failed to delete doctor');
      }
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim() && !selectedSpecialization) {
      fetchDoctors();
      return;
    }
    try {
      setLoading(true);
      let data;
      if (searchTerm) {
        data = await doctorService.searchDoctors(searchTerm);
      } else if (selectedSpecialization) {
        data = await doctorService.getDoctorsBySpecialization(selectedSpecialization);
      }
      setDoctors(data || []);
    } catch (err) {
      setError('Search failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSpecializationFilter = async (spec) => {
    setSelectedSpecialization(spec);
    if (!spec) {
      fetchDoctors();
      return;
    }
    try {
      setLoading(true);
      const data = await doctorService.getDoctorsBySpecialization(spec);
      setDoctors(data);
    } catch (err) {
      setError('Filter failed');
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedSpecialization('');
    fetchDoctors();
  };

  if (loading) return <div className="card">Loading doctors...</div>;

  return (
    <div className="card">
      <div style={{ marginBottom: '20px' }}>
        <h2>Doctor List</h2>
        <div style={{ display: 'flex', gap: '10px', marginTop: '10px', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Search by name or specialization..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-control"
            style={{ width: '250px' }}
          />
          <select
            value={selectedSpecialization}
            onChange={(e) => handleSpecializationFilter(e.target.value)}
            className="form-control"
            style={{ width: '200px' }}
          >
            <option value="">All Specializations</option>
            {specializations.map((spec, index) => (
              <option key={index} value={spec}>{spec}</option>
            ))}
          </select>
          <button onClick={handleSearch} className="btn btn-primary">Search</button>
          <button onClick={clearFilters} className="btn btn-warning">Clear</button>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      {doctors.length === 0 ? (
        <p>No doctors found.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Specialization</th>
              <th>Qualification</th>
              <th>Availability</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((doctor) => (
              <tr key={doctor.id}>
                <td>{doctor.id}</td>
                <td>{doctor.firstName} {doctor.lastName}</td>
                <td>{doctor.email}</td>
                <td>{doctor.specialization}</td>
                <td>{doctor.qualification || '-'}</td>
                <td>{doctor.availability || '-'}</td>
                <td>
                  <button
                    onClick={() => onEdit(doctor)}
                    className="btn btn-warning"
                    style={{ marginRight: '10px' }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(doctor.id, `${doctor.firstName} ${doctor.lastName}`)}
                    className="btn btn-danger"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DoctorList;