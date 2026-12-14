
package com.placement.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.placement.entity.Job;
import com.placement.entity.Company;
import com.placement.repository.JobRepository;
import com.placement.repository.CompanyRepository;

@Service
public class JobService {

    private final JobRepository jobRepository;
    private final CompanyRepository companyRepository;

    public JobService(
            JobRepository jobRepository,
            CompanyRepository companyRepository) {

        this.jobRepository = jobRepository;
        this.companyRepository = companyRepository;
    }

    // Add a new job
    public Job addJob(Job job) {

        Long companyId = job.getCompany().getCompanyId();

        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new RuntimeException("Company not found"));

        job.setCompany(company);

        return jobRepository.save(job);
    }

    // Get all jobs
    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }

    // Get job by ID
    public Optional<Job> getJobById(Long jobId) {
        return jobRepository.findById(jobId);
    }

    // Update job
    public Job updateJob(Long jobId, Job updatedJob) {

        Job existingJob = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        Long companyId = updatedJob.getCompany().getCompanyId();

        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new RuntimeException("Company not found"));

        existingJob.setCompany(company);
        existingJob.setJobTitle(updatedJob.getJobTitle());
        existingJob.setDescription(updatedJob.getDescription());
        existingJob.setMinCgpa(updatedJob.getMinCgpa());
        existingJob.setDepartment(updatedJob.getDepartment());
        existingJob.setGraduationYear(updatedJob.getGraduationYear());
        existingJob.setLastDate(updatedJob.getLastDate());

        return jobRepository.save(existingJob);
    }

    // Delete job
    public void deleteJob(Long jobId) {

        if (!jobRepository.existsById(jobId)) {
            throw new RuntimeException("Job not found");
        }

        jobRepository.deleteById(jobId);
    }
}
