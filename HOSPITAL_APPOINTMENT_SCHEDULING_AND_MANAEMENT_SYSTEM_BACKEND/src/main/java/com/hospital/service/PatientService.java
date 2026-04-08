package com.hospital.service;

import com.hospital.entity.Patient;
import com.hospital.repository.PatientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class PatientService {
    
    @Autowired
    private PatientRepository patientRepository;
    
    public Patient savePatient(Patient patient) {
        if (patient.getId() == null && patientRepository.existsByEmail(patient.getEmail())) {
            throw new RuntimeException("Email already exists: " + patient.getEmail());
        }
        if (patient.getId() == null && patientRepository.existsByPhoneNumber(patient.getPhoneNumber())) {
            throw new RuntimeException("Phone number already exists: " + patient.getPhoneNumber());
        }
        return patientRepository.save(patient);
    }
    
    public List<Patient> getAllPatients() { return patientRepository.findAll(); }
    public Optional<Patient> getPatientById(Long id) { return patientRepository.findById(id); }
    public Optional<Patient> getPatientByEmail(String email) { return patientRepository.findByEmail(email); }
    public List<Patient> searchPatients(String searchTerm) {
        return patientRepository.findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(searchTerm, searchTerm);
    }
    public void deletePatient(Long id) { patientRepository.deleteById(id); }
    public long getPatientCount() { return patientRepository.count(); }
    
    public Patient updatePatient(Long id, Patient patientDetails) {
        Patient existingPatient = patientRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Patient not found with id: " + id));
        existingPatient.setFirstName(patientDetails.getFirstName());
        existingPatient.setLastName(patientDetails.getLastName());
        existingPatient.setEmail(patientDetails.getEmail());
        existingPatient.setPhoneNumber(patientDetails.getPhoneNumber());
        existingPatient.setDateOfBirth(patientDetails.getDateOfBirth());
        existingPatient.setAddress(patientDetails.getAddress());
        existingPatient.setGender(patientDetails.getGender());
        return patientRepository.save(existingPatient);
    }
}