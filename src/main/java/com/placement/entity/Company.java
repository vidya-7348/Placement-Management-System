
package com.placement.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Column;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Pattern;

@Entity
@Table(name = "companies")
public class Company {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long companyId;

    @NotBlank(message = "Company name is required")
    @Column(nullable = false)
    private String companyName;

    @NotBlank(message = "Company location is required")
    private String location;

    @NotBlank(message = "Company email is required")
    @Email(message = "Please enter a valid company email")
    @Column(unique = true)
    private String email;

    @NotBlank(message = "Company website is required")
    @Pattern(
        regexp = "^(https?://).+",
        message = "Website must start with http:// or https://"
    )
    private String website;

    // Default constructor
    public Company() {

    }

    // Parameterized constructor
    public Company(String companyName, String location, String email, String website) {
        this.companyName = companyName;
        this.location = location;
        this.email = email;
        this.website = website;
    }

    // Getters and Setters

    public Long getCompanyId() {
        return companyId;
    }

    public void setCompanyId(Long companyId) {
        this.companyId = companyId;
    }

    public String getCompanyName() {
        return companyName;
    }

    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getWebsite() {
        return website;
    }

    public void setWebsite(String website) {
        this.website = website;
    }
}
