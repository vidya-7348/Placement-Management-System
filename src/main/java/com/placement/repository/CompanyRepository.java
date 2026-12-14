package com.placement.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.placement.entity.Company;

public interface CompanyRepository extends JpaRepository<Company, Long> {
	boolean existsByEmail(String email);
	boolean existsByEmailAndCompanyIdNot(String email, Long companyId);
}
