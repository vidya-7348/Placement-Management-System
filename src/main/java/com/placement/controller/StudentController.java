
package com.placement.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.placement.entity.Student;
import com.placement.service.StudentService;

@RestController
@RequestMapping("/students")
@CrossOrigin(origins = "*")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    // Student creates their own profile
    @PostMapping("/add")
    public ResponseEntity<Student> addStudent(
            @Valid @RequestBody Student student,
            Authentication authentication) {

        String email = authentication.getName();

        Student savedStudent = studentService.addStudent(student, email);

        return new ResponseEntity<>(savedStudent, HttpStatus.CREATED);
    }

    // Get all students
    @GetMapping("/all")
    public ResponseEntity<List<Student>> getAllStudents() {
        return ResponseEntity.ok(studentService.getAllStudents());
    }

    // Get student by ID
    @GetMapping("/{studentId}")
    public ResponseEntity<Student> getStudentById(
            @PathVariable Long studentId) {

        Student student = studentService.getStudentById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        return ResponseEntity.ok(student);
    }

    // Get logged-in student's profile
    @GetMapping("/my-profile")
    public ResponseEntity<Student> getMyProfile(
            Authentication authentication) {

        String email = authentication.getName();

        Student student = studentService.getMyProfile(email);

        return ResponseEntity.ok(student);
    }

    // Update student profile
    @PutMapping("/update/{studentId}")
    public ResponseEntity<Student> updateStudent(
            @PathVariable Long studentId,
            @Valid @RequestBody Student student) {

        Student updatedStudent = studentService.updateStudent(studentId, student);

        return ResponseEntity.ok(updatedStudent);
    }

    // Delete student
    @DeleteMapping("/delete/{studentId}")
    public ResponseEntity<Void> deleteStudent(
            @PathVariable Long studentId) {

        studentService.deleteStudent(studentId);

        return ResponseEntity.noContent().build();
    }
}
