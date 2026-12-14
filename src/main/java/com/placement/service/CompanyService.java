
package com.placement.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.placement.entity.Company;
import com.placement.repository.CompanyRepository;

@Service
public class CompanyService {

    private final CompanyRepository companyRepository;

    public CompanyService(CompanyRepository companyRepository) {
        this.companyRepository = companyRepository;
    }

    // Add a new company
    public Company addCompany(Company company) {

        if (company.getEmail() != null &&
                companyRepository.existsByEmail(company.getEmail())) {
            throw new RuntimeException("Company email already registered");
        }

        return companyRepository.save(company);
    }

    // Get all companies
    public List<Company> getAllCompanies() {
        return companyRepository.findAll();
    }

    // Update company
    public Company updateCompany(Long companyId, Company updatedCompany) {

        Company existingCompany = companyRepository.findById(companyId)
                .orElseThrow(() -> new RuntimeException("Company not found"));

        if (companyRepository.existsByEmailAndCompanyIdNot(
                updatedCompany.getEmail(), companyId)) {
            throw new RuntimeException("Company email already registered");
        }

        existingCompany.setCompanyName(updatedCompany.getCompanyName());
        existingCompany.setLocation(updatedCompany.getLocation());
        existingCompany.setEmail(updatedCompany.getEmail());
        existingCompany.setWebsite(updatedCompany.getWebsite());

        return companyRepository.save(existingCompany);
    }

    // Delete company
    public void deleteCompany(Long companyId) {

        if (!companyRepository.existsById(companyId)) {
            throw new RuntimeException("Company not found");
        }

        companyRepository.deleteById(companyId);
    }
}
