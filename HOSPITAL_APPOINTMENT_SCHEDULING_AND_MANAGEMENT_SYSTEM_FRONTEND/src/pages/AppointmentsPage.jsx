import React, { useState } from 'react';
import AppointmentList from '../components/appointments/AppointmentList';
import AppointmentForm from '../components/appointments/AppointmentForm';

const AppointmentsPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [refreshList, setRefreshList] = useState(false);

  const handleAddClick = () => {
    setShowForm(true);
  };

  const handleFormSave = () => {
    setShowForm(false);
    setRefreshList(!refreshList);
  };

  const handleFormCancel = () => {
    setShowForm(false);
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Appointment Management</h1>
        {!showForm && (
          <button onClick={handleAddClick} className="btn btn-primary">
            + Book New Appointment
          </button>
        )}
      </div>

      {showForm ? (
        <AppointmentForm
          onSave={handleFormSave}
          onCancel={handleFormCancel}
        />
      ) : (
        <AppointmentList refresh={refreshList} />
      )}
    </div>
  );
};

export default AppointmentsPage;