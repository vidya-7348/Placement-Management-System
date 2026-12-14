
package com.placement.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.placement.entity.Application;

public interface ApplicationRepository extends JpaRepository<Application, Long> {

    boolean existsByStudentStudentIdAndJobJobId(Long studentId, Long jobId);

    // Get applications of a particular student
    List<Application> findByStudentStudentId(Long studentId);
}
