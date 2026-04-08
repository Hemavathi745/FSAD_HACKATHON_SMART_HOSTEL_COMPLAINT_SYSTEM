package com.hospital.controller;

import com.hospital.dto.AppointmentDTO;
import com.hospital.entity.Appointment;
import com.hospital.service.AppointmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {
    
    @Autowired
    private AppointmentService appointmentService;
    
    @PostMapping
    public ResponseEntity<?> createAppointment(@RequestBody AppointmentRequest request) {
        try {
            Appointment appointment = appointmentService.createAppointment(
                request.getPatientId(), request.getDoctorId(),
                request.getAppointmentDate(), request.getAppointmentTime(), request.getReason());
            return new ResponseEntity<>(appointment, HttpStatus.CREATED);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
        }
    }
    
    @GetMapping
    public List<AppointmentDTO> getAllAppointments() { 
        return appointmentService.getAllAppointments(); 
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<?> getAppointmentById(@PathVariable Long id) {
        try {
            AppointmentDTO appointment = appointmentService.getAppointmentById(id);
            return ResponseEntity.ok(appointment);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    @GetMapping("/patient/{patientId}")
    public List<AppointmentDTO> getAppointmentsByPatient(@PathVariable Long patientId) { 
        return appointmentService.getAppointmentsByPatient(patientId); 
    }
    
    @GetMapping("/doctor/{doctorId}")
    public List<AppointmentDTO> getAppointmentsByDoctor(@PathVariable Long doctorId) { 
        return appointmentService.getAppointmentsByDoctor(doctorId); 
    }
    
    @GetMapping("/upcoming")
    public List<Appointment> getUpcomingAppointments() { 
        return appointmentService.getUpcomingAppointments(); 
    }
    
    @PutMapping("/{id}/cancel")
    public ResponseEntity<?> cancelAppointment(@PathVariable Long id) {
        return ResponseEntity.ok(appointmentService.cancelAppointment(id));
    }
    
    @PutMapping("/{id}/complete")
    public ResponseEntity<?> completeAppointment(@PathVariable Long id) {
        return ResponseEntity.ok(appointmentService.completeAppointment(id));
    }
    
    @GetMapping("/check-slot")
    public Map<String, Boolean> checkSlotAvailability(
            @RequestParam Long doctorId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.TIME) LocalTime time) {
        Map<String, Boolean> response = new HashMap<>();
        response.put("available", appointmentService.isSlotAvailable(doctorId, date, time));
        return response;
    }
    
    static class AppointmentRequest {
        private Long patientId;
        private Long doctorId;
        private LocalDate appointmentDate;
        private LocalTime appointmentTime;
        private String reason;
        
        public Long getPatientId() { return patientId; }
        public void setPatientId(Long patientId) { this.patientId = patientId; }
        public Long getDoctorId() { return doctorId; }
        public void setDoctorId(Long doctorId) { this.doctorId = doctorId; }
        public LocalDate getAppointmentDate() { return appointmentDate; }
        public void setAppointmentDate(LocalDate appointmentDate) { this.appointmentDate = appointmentDate; }
        public LocalTime getAppointmentTime() { return appointmentTime; }
        public void setAppointmentTime(LocalTime appointmentTime) { this.appointmentTime = appointmentTime; }
        public String getReason() { return reason; }
        public void setReason(String reason) { this.reason = reason; }
    }
}