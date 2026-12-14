
package com.placement.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.placement.entity.Student;
import com.placement.entity.User;
import com.placement.repository.StudentRepository;
import com.placement.repository.UserRepository;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final UserRepository userRepository;

    public StudentService(
            StudentRepository studentRepository,
            UserRepository userRepository) {

        this.studentRepository = studentRepository;
        this.userRepository = userRepository;
    }

    // Add student profile
    public Student addStudent(Student student, String email) {

        User user = userRepository.findByEmail(email);

        if (user == null) {
            throw new RuntimeException("User not found");
        }

        if (!"STUDENT".equals(user.getRole())) {
            throw new RuntimeException("Only students can create student profiles");
        }

        Student existingStudent = studentRepository.findByUser_Email(email);

        if (existingStudent != null) {
            throw new RuntimeException("Student profile already exists for this user");
        }

        student.setUser(user);

        return studentRepository.save(student);
    }

    // Get all students
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // Get student by ID
    public Optional<Student> getStudentById(Long studentId) {
        return studentRepository.findById(studentId);
    }

    // Get logged-in student's profile
    public Student getMyProfile(String email) {

        Student student = studentRepository.findByUser_Email(email);

        if (student == null) {
            throw new RuntimeException("Student profile not found");
        }

        return student;
    }

    // Update student profile
    public Student updateStudent(Long studentId, Student updatedStudent) {

        Student existingStudent = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        existingStudent.setRollNumber(updatedStudent.getRollNumber());
        existingStudent.setDepartment(updatedStudent.getDepartment());
        existingStudent.setGraduationYear(updatedStudent.getGraduationYear());
        existingStudent.setCgpa(updatedStudent.getCgpa());
        existingStudent.setPhone(updatedStudent.getPhone());

        return studentRepository.save(existingStudent);
    }

    // Delete student
    public void deleteStudent(Long studentId) {

        if (!studentRepository.existsById(studentId)) {
            throw new RuntimeException("Student not found");
        }

        studentRepository.deleteById(studentId);
    }
}
