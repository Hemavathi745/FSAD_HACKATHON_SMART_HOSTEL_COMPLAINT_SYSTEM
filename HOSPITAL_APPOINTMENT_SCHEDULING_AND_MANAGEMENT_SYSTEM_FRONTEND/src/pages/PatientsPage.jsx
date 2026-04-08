import React, { useState } from 'react';
import PatientList from '../components/patients/PatientList';
import PatientForm from '../components/patients/PatientForm';

const PatientsPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);
  const [refreshList, setRefreshList] = useState(false);

  const handleAddClick = () => {
    setEditingPatient(null);
    setShowForm(true);
  };

  const handleEdit = (patient) => {
    setEditingPatient(patient);
    setShowForm(true);
  };

  const handleFormSave = () => {
    setShowForm(false);
    setEditingPatient(null);
    setRefreshList(!refreshList);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingPatient(null);
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Patient Management</h1>
        {!showForm && (
          <button onClick={handleAddClick} className="btn btn-primary">
            + Add New Patient
          </button>
        )}
      </div>

      {showForm ? (
        <PatientForm
          patient={editingPatient}
          onSave={handleFormSave}
          onCancel={handleFormCancel}
        />
      ) : (
        <PatientList onEdit={handleEdit} refresh={refreshList} />
      )}
    </div>
  );
};

export default PatientsPage;