import React, { useState } from 'react';
import DoctorList from '../components/doctors/DoctorList';
import DoctorForm from '../components/doctors/DoctorForm';

const DoctorsPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [refreshList, setRefreshList] = useState(false);

  const handleAddClick = () => {
    setEditingDoctor(null);
    setShowForm(true);
  };

  const handleEdit = (doctor) => {
    setEditingDoctor(doctor);
    setShowForm(true);
  };

  const handleFormSave = () => {
    setShowForm(false);
    setEditingDoctor(null);
    setRefreshList(!refreshList);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingDoctor(null);
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Doctor Management</h1>
        {!showForm && (
          <button onClick={handleAddClick} className="btn btn-primary">
            + Add New Doctor
          </button>
        )}
      </div>

      {showForm ? (
        <DoctorForm
          doctor={editingDoctor}
          onSave={handleFormSave}
          onCancel={handleFormCancel}
        />
      ) : (
        <DoctorList onEdit={handleEdit} refresh={refreshList} />
      )}
    </div>
  );
};

export default DoctorsPage;