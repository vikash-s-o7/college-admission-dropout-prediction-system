package com.studentdropout.prediction.service;

import com.studentdropout.prediction.config.JwtTokenProvider;
import com.studentdropout.prediction.model.User;
import com.studentdropout.prediction.model.StudentProfile;
import com.studentdropout.prediction.repository.UserRepository;
import com.studentdropout.prediction.repository.StudentProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StudentProfileRepository studentRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtTokenProvider tokenProvider;

    public Map<String, Object> registerStudent(Map<String, Object> payload) {
        if (payload == null) {
            throw new RuntimeException("Request payload is empty");
        }

        String email = safeString(payload.get("email"), "");
        if (email.isEmpty()) {
            throw new RuntimeException("Email is required");
        }
        if (userRepository.existsByEmail(email)) {
            throw new RuntimeException("Email already exists");
        }

        String rollNo = safeString(payload.get("rollNo"), "");
        if (rollNo.isEmpty()) {
            throw new RuntimeException("Roll number is required");
        }
        if (studentRepository.findByRollNo(rollNo).isPresent()) {
            throw new RuntimeException("Roll number already registered");
        }

        String password = safeString(payload.get("password"), "");
        if (password.isEmpty()) {
            throw new RuntimeException("Password is required");
        }

        String name = safeString(payload.get("name"), "");
        if (name.isEmpty()) {
            throw new RuntimeException("Name is required");
        }

        String department = safeString(payload.get("department"), "");
        if (department.isEmpty()) {
            throw new RuntimeException("Department is required");
        }

        // Create authentication user
        User user = User.builder()
                .email(email)
                .password(passwordEncoder.encode(password))
                .name(name)
                .role(User.Role.STUDENT)
                .department(department)
                .build();

        User savedUser = userRepository.save(user);

        // Create student profile with baseline academic defaults
        StudentProfile profile = StudentProfile.builder()
                .user(savedUser)
                .rollNo(rollNo)
                .department(savedUser.getDepartment())
                .year(safeString(payload.get("year"), "1st"))
                .semester(safeString(payload.get("semester"), "1st"))
                .section(safeString(payload.get("section"), "A"))
                .gender(safeString(payload.get("gender"), "Male"))
                .dob(safeString(payload.get("dob"), ""))
                .phone(safeString(payload.get("phone"), ""))
                .parentName(safeString(payload.get("parentName"), ""))
                .parentPhone(safeString(payload.get("parentPhone"), ""))
                .address(safeString(payload.get("address"), ""))
                .attendance(100)
                .internalMarks(0)
                .semGpa(0.0)
                .assignmentScore(0)
                .behavior(80)
                .feeStatus("Paid")
                .health("Good")
                .participation("Medium")
                .familyIncome(300000.0)
                .travelDistance(5.0)
                .studyHours(4.0)
                .placementInterest("Yes")
                .riskScore(5)
                .riskCategory("SAFE")
                .confidenceScore(100)
                .reasons("Baseline record. No failures reported.")
                .suggestion("Welcome! Keep attending classes regularly.")
                .build();

        studentRepository.save(profile);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("user", savedUser);
        return response;
    }

    private String safeString(Object value, String defaultValue) {
        return (value != null && !value.toString().trim().isEmpty()) ? value.toString() : defaultValue;
    }


    public Map<String, Object> login(String email, String password, String role) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        if (!user.getRole().name().equals(role)) {
            throw new RuntimeException("Selected role does not match user account privileges");
        }

        String token = tokenProvider.generateToken(user.getEmail(), user.getRole().name());

        Map<String, Object> response = new HashMap<>();
        response.put("token", token);
        response.put("user", user);
        return response;
    }
}
