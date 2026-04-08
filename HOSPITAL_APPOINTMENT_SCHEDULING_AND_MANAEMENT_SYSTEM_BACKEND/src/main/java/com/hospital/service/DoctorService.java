package com.hospital.service;

import com.hospital.entity.Doctor;
import com.hospital.repository.DoctorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class DoctorService {
    
    @Autowired
    private DoctorRepository doctorRepository;
    
    public Doctor saveDoctor(Doctor doctor) { return doctorRepository.save(doctor); }
    public List<Doctor> getAllDoctors() { return doctorRepository.findAll(); }
    public Optional<Doctor> getDoctorById(Long id) { return doctorRepository.findById(id); }
    public Optional<Doctor> getDoctorByEmail(String email) { return doctorRepository.findByEmail(email); }
    public List<Doctor> getDoctorsBySpecialization(String specialization) { return doctorRepository.findBySpecialization(specialization); }
    public List<String> getAllSpecializations() { return doctorRepository.findDistinctSpecializations(); }
    public void deleteDoctor(Long id) { doctorRepository.deleteById(id); }
    public long getDoctorCount() { return doctorRepository.count(); }
    
    public List<Doctor> searchDoctors(String searchTerm) {
        return doctorRepository.findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCaseOrSpecializationContainingIgnoreCase(
            searchTerm, searchTerm, searchTerm);
    }
    
    public Doctor updateDoctor(Long id, Doctor doctorDetails) {
        Doctor existingDoctor = doctorRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + id));
        existingDoctor.setFirstName(doctorDetails.getFirstName());
        existingDoctor.setLastName(doctorDetails.getLastName());
        existingDoctor.setEmail(doctorDetails.getEmail());
        existingDoctor.setSpecialization(doctorDetails.getSpecialization());
        existingDoctor.setQualification(doctorDetails.getQualification());
        existingDoctor.setAvailability(doctorDetails.getAvailability());
        return doctorRepository.save(existingDoctor);
    }
}