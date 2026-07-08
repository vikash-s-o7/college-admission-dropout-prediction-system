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
        String email = payload.get("email").toString();
        if (userRepository.existsByEmail(email)) {
            throw new RuntimeException("Email already exists");
        }

        // Create authentication user
        User user = User.builder()
                .email(email)
                .password(passwordEncoder.encode(payload.get("password").toString()))
                .name(payload.get("name").toString())
                .role(User.Role.STUDENT)
                .department(payload.get("department").toString())
                .build();

        User savedUser = userRepository.save(user);

        // Create student profile with baseline academic defaults
        StudentProfile profile = StudentProfile.builder()
                .user(savedUser)
                .rollNo(payload.get("rollNo").toString())
                .department(savedUser.getDepartment())
                .year(payload.getOrDefault("year", "1st").toString())
                .semester(payload.getOrDefault("semester", "1st").toString())
                .section(payload.getOrDefault("section", "A").toString())
                .gender(payload.getOrDefault("gender", "Male").toString())
                .dob(payload.getOrDefault("dob", "").toString())
                .phone(payload.getOrDefault("phone", "").toString())
                .parentName(payload.getOrDefault("parentName", "").toString())
                .parentPhone(payload.getOrDefault("parentPhone", "").toString())
                .address(payload.getOrDefault("address", "").toString())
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
