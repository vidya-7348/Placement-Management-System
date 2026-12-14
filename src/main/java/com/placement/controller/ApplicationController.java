
package com.placement.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.placement.entity.Application;
import com.placement.service.ApplicationService;

@RestController
@RequestMapping("/applications")
@CrossOrigin(origins = "*")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    // Apply for a job
    @PostMapping("/apply")
    public ResponseEntity<Application> applyForJob(
            @RequestBody Application application,
            Authentication authentication) {

        String email = authentication.getName();

        Application savedApplication =
                applicationService.applyForJob(application, email);

        return new ResponseEntity<>(
                savedApplication, HttpStatus.CREATED);
    }

    // Get all applications (Admin)
    @GetMapping("/all")
    public ResponseEntity<List<Application>> getAllApplications() {
        return ResponseEntity.ok(
                applicationService.getAllApplications());
    }

    // Get applications of logged-in student
    @GetMapping("/my-applications")
    public ResponseEntity<List<Application>> getStudentApplications(
            Authentication authentication) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                applicationService.getStudentApplications(email));
    }

    // Get application by ID
    @GetMapping("/{applicationId}")
    public ResponseEntity<Application> getApplicationById(
            @PathVariable Long applicationId) {

        return ResponseEntity.ok(
                applicationService.getApplicationById(applicationId));
    }

    // Update application status
    @PutMapping("/update-status/{applicationId}")
    public ResponseEntity<Application> updateApplicationStatus(
            @PathVariable Long applicationId,
            @RequestParam String status) {

        Application updatedApplication =
                applicationService.updateApplicationStatus(
                        applicationId, status);

        return ResponseEntity.ok(updatedApplication);
    }

    // Delete application
    @DeleteMapping("/delete/{applicationId}")
    public ResponseEntity<Void> deleteApplication(
            @PathVariable Long applicationId) {

        applicationService.deleteApplication(applicationId);

        return ResponseEntity.noContent().build();
    }
}
