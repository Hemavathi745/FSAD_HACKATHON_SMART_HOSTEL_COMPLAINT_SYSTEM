package com.hospital.appointmentsystem;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication(scanBasePackages = "com.hospital")
@EntityScan(basePackages = "com.hospital.entity")
@EnableJpaRepositories(basePackages = "com.hospital.repository")
public class AppointmentSystemApplication {
    public static void main(String[] args) {
        SpringApplication.run(AppointmentSystemApplication.class, args);
        System.out.println("========================================");
        System.out.println("Hospital Management System Backend Started!");
        System.out.println("API available at: http://localhost:8080");
        System.out.println("========================================");
    }
}