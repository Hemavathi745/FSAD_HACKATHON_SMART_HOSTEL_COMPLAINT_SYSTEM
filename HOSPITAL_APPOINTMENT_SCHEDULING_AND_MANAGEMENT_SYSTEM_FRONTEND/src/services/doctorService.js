import api from './api';

export const doctorService = {
  // Get all doctors
  getAllDoctors: async () => {
    try {
      const response = await api.get('/doctors');
      return response.data;
    } catch (error) {
      console.error('API Error - getAllDoctors:', error);
      throw error;
    }
  },

  // Get doctor by ID
  getDoctorById: async (id) => {
    try {
      const response = await api.get(`/doctors/${id}`);
      return response.data;
    } catch (error) {
      console.error('API Error - getDoctorById:', error);
      throw error;
    }
  },

  // Create new doctor
  createDoctor: async (doctor) => {
    try {
      const response = await api.post('/doctors', doctor);
      return response.data;
    } catch (error) {
      console.error('API Error - createDoctor:', error);
      throw error;
    }
  },

  // Update doctor
  updateDoctor: async (id, doctor) => {
    try {
      const response = await api.put(`/doctors/${id}`, doctor);
      return response.data;
    } catch (error) {
      console.error('API Error - updateDoctor:', error);
      throw error;
    }
  },

  // Delete doctor
  deleteDoctor: async (id) => {
    try {
      const response = await api.delete(`/doctors/${id}`);
      return response.data;
    } catch (error) {
      console.error('API Error - deleteDoctor:', error);
      throw error;
    }
  },

  // Get doctors by specialization
  getDoctorsBySpecialization: async (specialization) => {
    try {
      const response = await api.get(`/doctors/specialization/${specialization}`);
      return response.data;
    } catch (error) {
      console.error('API Error - getDoctorsBySpecialization:', error);
      throw error;
    }
  },

  // Get all specializations
  getAllSpecializations: async () => {
    try {
      const response = await api.get('/doctors/specializations');
      return response.data;
    } catch (error) {
      console.error('API Error - getAllSpecializations:', error);
      throw error;
    }
  },

  // Search doctors
  searchDoctors: async (term) => {
    try {
      const response = await api.get(`/doctors/search?term=${term}`);
      return response.data;
    } catch (error) {
      console.error('API Error - searchDoctors:', error);
      throw error;
    }
  },

  // Get doctor count
  getDoctorCount: async () => {
    try {
      const response = await api.get('/doctors/count');
      return response.data;
    } catch (error) {
      console.error('API Error - getDoctorCount:', error);
      throw error;
    }
  }
};