package com.hospital.controller;

import com.hospital.entity.Doctor;
import com.hospital.service.DoctorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
@RestController
@RequestMapping("/api/doctors")
public class DoctorController {
    
    @Autowired
    private DoctorService doctorService;
    
    @PostMapping
    public ResponseEntity<?> createDoctor(@RequestBody Doctor doctor) {
        try {
            return new ResponseEntity<>(doctorService.saveDoctor(doctor), HttpStatus.CREATED);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
        }
    }
    
    @GetMapping
    public List<Doctor> getAllDoctors() { return doctorService.getAllDoctors(); }
    
    @GetMapping("/{id}")
    public ResponseEntity<?> getDoctorById(@PathVariable Long id) {
        Optional<Doctor> doctor = doctorService.getDoctorById(id);
        if (doctor.isPresent()) return ResponseEntity.ok(doctor.get());
        else return ResponseEntity.notFound().build();
    }
    
    @GetMapping("/specializations")
    public List<String> getAllSpecializations() { return doctorService.getAllSpecializations(); }
    
    @GetMapping("/specialization/{specialization}")
    public List<Doctor> getDoctorsBySpecialization(@PathVariable String specialization) { 
        return doctorService.getDoctorsBySpecialization(specialization); 
    }
    
    @GetMapping("/search")
    public List<Doctor> searchDoctors(@RequestParam String term) { return doctorService.searchDoctors(term); }
    
    @PutMapping("/{id}")
    public ResponseEntity<?> updateDoctor(@PathVariable Long id, @RequestBody Doctor doctorDetails) {
        try {
            return ResponseEntity.ok(doctorService.updateDoctor(id, doctorDetails));
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteDoctor(@PathVariable Long id) {
        doctorService.deleteDoctor(id);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Doctor deleted successfully");
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/count")
    public Map<String, Long> getDoctorCount() {
        Map<String, Long> response = new HashMap<>();
        response.put("count", doctorService.getDoctorCount());
        return response;
    }
}