import api from './api';

export const patientService = {
  // Get all patients
  getAllPatients: async () => {
    const response = await api.get('/patients');
    return response.data;
  },

  // Get patient by ID
  getPatientById: async (id) => {
    const response = await api.get(`/patients/${id}`);
    return response.data;
  },

  // Create new patient
  createPatient: async (patient) => {
    const response = await api.post('/patients', patient);
    return response.data;
  },

  // Update patient
  updatePatient: async (id, patient) => {
    const response = await api.put(`/patients/${id}`, patient);
    return response.data;
  },

  // Delete patient
  deletePatient: async (id) => {
    const response = await api.delete(`/patients/${id}`);
    return response.data;
  },

  // Search patients
  searchPatients: async (term) => {
    const response = await api.get(`/patients/search?term=${term}`);
    return response.data;
  },

  // Get patient count
  getPatientCount: async () => {
    const response = await api.get('/patients/count');
    return response.data;
  }
};