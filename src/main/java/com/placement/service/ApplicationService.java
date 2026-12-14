
package com.placement.service;

import java.time.LocalDate;
import java.util.List;
import java.util.Set;

import org.springframework.stereotype.Service;

import com.placement.entity.Application;
import com.placement.entity.Student;
import com.placement.entity.Job;
import com.placement.repository.ApplicationRepository;
import com.placement.repository.StudentRepository;
import com.placement.repository.JobRepository;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final StudentRepository studentRepository;
    private final JobRepository jobRepository;

    private static final Set<String> VALID_STATUSES =
            Set.of("APPLIED", "SHORTLISTED", "REJECTED", "SELECTED");

    public ApplicationService(
            ApplicationRepository applicationRepository,
            StudentRepository studentRepository,
            JobRepository jobRepository) {

        this.applicationRepository = applicationRepository;
        this.studentRepository = studentRepository;
        this.jobRepository = jobRepository;
    }

    // Apply for a job using logged-in student's email
    public Application applyForJob(Application application, String email) {

        if (application.getJob() == null ||
                application.getJob().getJobId() == null) {
            throw new RuntimeException("Job ID is required");
        }

        Long jobId = application.getJob().getJobId();

        Student student = studentRepository.findByUser_Email(email);

        if (student == null) {
            throw new RuntimeException("Student profile not found");
        }

        Long studentId = student.getStudentId();

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        // Check duplicate application
        boolean alreadyApplied =
                applicationRepository.existsByStudentStudentIdAndJobJobId(
                        studentId, jobId);

        if (alreadyApplied) {
            throw new RuntimeException("You have already applied for this job");
        }

        // Check CGPA availability
        if (student.getCgpa() == null) {
            throw new RuntimeException("Student CGPA is not available");
        }

        // Check CGPA eligibility
        if (job.getMinCgpa() != null &&
                student.getCgpa() < job.getMinCgpa()) {
            throw new RuntimeException("You are not eligible due to CGPA");
        }

        // Check department
        if (job.getDepartment() != null &&
                !job.getDepartment().equalsIgnoreCase(student.getDepartment())) {
            throw new RuntimeException("You are not eligible for this department");
        }

        // Check graduation year
        if (job.getGraduationYear() != null &&
                !job.getGraduationYear().equals(student.getGraduationYear())) {
            throw new RuntimeException("You are not eligible for this graduation year");
        }

        // Check application deadline
        if (job.getLastDate() != null &&
                LocalDate.now().isAfter(job.getLastDate())) {
            throw new RuntimeException("Application deadline has passed");
        }

        // Set application details
        application.setStudent(student);
        application.setJob(job);
        application.setAppliedDate(LocalDate.now());
        application.setStatus("APPLIED");

        return applicationRepository.save(application);
    }

    // Get all applications (Admin)
    public List<Application> getAllApplications() {
        return applicationRepository.findAll();
    }

    // Get applications of a particular student
    public List<Application> getStudentApplications(String email) {

        Student student = studentRepository.findByUser_Email(email);

        if (student == null) {
            throw new RuntimeException("Student profile not found");
        }

        return applicationRepository.findByStudentStudentId(
                student.getStudentId());
    }

    // Get application by ID
    public Application getApplicationById(Long applicationId) {
        return applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));
    }

    // Update application status
    public Application updateApplicationStatus(Long applicationId, String status) {

        if (status == null || status.isBlank()) {
            throw new RuntimeException("Application status is required");
        }

        status = status.trim().toUpperCase();

        if (!VALID_STATUSES.contains(status)) {
            throw new RuntimeException("Invalid application status");
        }

        Application application = getApplicationById(applicationId);
        application.setStatus(status);

        return applicationRepository.save(application);
    }

    // Delete application
    public void deleteApplication(Long applicationId) {

        if (!applicationRepository.existsById(applicationId)) {
            throw new RuntimeException("Application not found");
        }

        applicationRepository.deleteById(applicationId);
    }
}
