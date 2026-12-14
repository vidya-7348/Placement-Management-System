
package com.placement.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.placement.entity.Job;
import com.placement.service.JobService;

@RestController
@RequestMapping("/jobs")
@CrossOrigin(origins = "*")
public class JobController {

    private final JobService jobService;

    public JobController(JobService jobService) {
        this.jobService = jobService;
    }

    // Add a new job
    @PostMapping("/add")
    public ResponseEntity<Job> addJob(
            @Valid @RequestBody Job job) {

        Job savedJob = jobService.addJob(job);

        return new ResponseEntity<>(savedJob, HttpStatus.CREATED);
    }

    // Get all jobs
    @GetMapping("/all")
    public ResponseEntity<List<Job>> getAllJobs() {
        return ResponseEntity.ok(jobService.getAllJobs());
    }

    // Get job by ID
    @GetMapping("/{jobId}")
    public ResponseEntity<Job> getJobById(
            @PathVariable Long jobId) {

        Job job = jobService.getJobById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        return ResponseEntity.ok(job);
    }

    // Update job
    @PutMapping("/update/{jobId}")
    public ResponseEntity<Job> updateJob(
            @PathVariable Long jobId,
            @Valid @RequestBody Job job) {

        Job updatedJob = jobService.updateJob(jobId, job);

        return ResponseEntity.ok(updatedJob);
    }

    // Delete job
    @DeleteMapping("/delete/{jobId}")
    public ResponseEntity<Void> deleteJob(
            @PathVariable Long jobId) {

        jobService.deleteJob(jobId);

        return ResponseEntity.noContent().build();
    }
}
