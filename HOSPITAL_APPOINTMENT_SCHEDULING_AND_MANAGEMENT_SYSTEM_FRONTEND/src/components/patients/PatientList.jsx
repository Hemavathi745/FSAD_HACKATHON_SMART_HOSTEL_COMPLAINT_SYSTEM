import React, { useState, useEffect } from 'react';
import { patientService } from '../../services/patientService';

const PatientList = ({ onEdit, refresh }) => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchPatients();
  }, [refresh]);

  const fetchPatients = async () => {
    try {
      setLoading(true);
      const data = await patientService.getAllPatients();
      setPatients(data);
      setError('');
    } catch (err) {
      setError('Failed to fetch patients');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete patient: ${name}?`)) {
      try {
        await patientService.deletePatient(id);
        fetchPatients();
        alert('Patient deleted successfully');
      } catch (err) {
        setError('Failed to delete patient');
      }
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      fetchPatients();
      return;
    }
    try {
      setLoading(true);
      const data = await patientService.searchPatients(searchTerm);
      setPatients(data);
    } catch (err) {
      setError('Search failed');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="card">Loading patients...</div>;

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h2>Patient List</h2>
        <div>
          <input
            type="text"
            placeholder="Search by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-control"
            style={{ display: 'inline-block', width: '200px', marginRight: '10px' }}
          />
          <button onClick={handleSearch} className="btn btn-primary">Search</button>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      {patients.length === 0 ? (
        <p>No patients found.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Gender</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient) => (
              <tr key={patient.id}>
                <td>{patient.id}</td>
                <td>{patient.firstName}</td>
                <td>{patient.lastName}</td>
                <td>{patient.email}</td>
                <td>{patient.phoneNumber}</td>
                <td>{patient.gender || '-'}</td>
                <td>
                  <button
                    onClick={() => onEdit(patient)}
                    className="btn btn-warning"
                    style={{ marginRight: '10px' }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(patient.id, `${patient.firstName} ${patient.lastName}`)}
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

export default PatientList;