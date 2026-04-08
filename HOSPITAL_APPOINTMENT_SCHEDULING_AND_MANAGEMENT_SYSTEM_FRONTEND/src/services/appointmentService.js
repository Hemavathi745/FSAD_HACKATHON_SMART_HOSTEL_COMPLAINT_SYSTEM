import api from './api';

export const appointmentService = {
  // Get all appointments
  getAllAppointments: async () => {
    const response = await api.get('/appointments');
    return response.data;
  },

  // Get appointment by ID
  getAppointmentById: async (id) => {
    const response = await api.get(`/appointments/${id}`);
    return response.data;
  },

  // Create new appointment
  createAppointment: async (appointment) => {
    const response = await api.post('/appointments', appointment);
    return response.data;
  },

  // Get appointments by patient
  getAppointmentsByPatient: async (patientId) => {
    const response = await api.get(`/appointments/patient/${patientId}`);
    return response.data;
  },

  // Get appointments by doctor
  getAppointmentsByDoctor: async (doctorId) => {
    const response = await api.get(`/appointments/doctor/${doctorId}`);
    return response.data;
  },

  // Get appointments by date
  getAppointmentsByDate: async (date) => {
    const response = await api.get(`/appointments/date/${date}`);
    return response.data;
  },

  // Get upcoming appointments
  getUpcomingAppointments: async () => {
    const response = await api.get('/appointments/upcoming');
    return response.data;
  },

  // Cancel appointment
  cancelAppointment: async (id) => {
    const response = await api.put(`/appointments/${id}/cancel`);
    return response.data;
  },

  // Complete appointment
  completeAppointment: async (id) => {
    const response = await api.put(`/appointments/${id}/complete`);
    return response.data;
  },

  // Check slot availability
  checkSlotAvailability: async (doctorId, date, time) => {
    const response = await api.get(`/appointments/check-slot?doctorId=${doctorId}&date=${date}&time=${time}`);
    return response.data;
  }
};