
package com.placement.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.placement.entity.Company;
import com.placement.service.CompanyService;

@RestController
@RequestMapping("/companies")
@CrossOrigin(origins = "*")
public class CompanyController {

    private final CompanyService companyService;

    public CompanyController(CompanyService companyService) {
        this.companyService = companyService;
    }

    // Add company
    @PostMapping("/add")
    public ResponseEntity<Company> addCompany(
            @Valid @RequestBody Company company) {

        Company savedCompany = companyService.addCompany(company);

        return new ResponseEntity<>(savedCompany, HttpStatus.CREATED);
    }

    // Get all companies
    @GetMapping("/all")
    public ResponseEntity<List<Company>> getAllCompanies() {
        return ResponseEntity.ok(companyService.getAllCompanies());
    }

    // Update company
    @PutMapping("/update/{companyId}")
    public ResponseEntity<Company> updateCompany(
            @PathVariable Long companyId,
            @Valid @RequestBody Company company) {

        Company updatedCompany =
                companyService.updateCompany(companyId, company);

        return ResponseEntity.ok(updatedCompany);
    }

    // Delete company
    @DeleteMapping("/delete/{companyId}")
    public ResponseEntity<Void> deleteCompany(
            @PathVariable Long companyId) {

        companyService.deleteCompany(companyId);

        return ResponseEntity.noContent().build();
    }
}
