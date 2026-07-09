package com.studentdropout.prediction.service;

import com.studentdropout.prediction.config.JwtTokenProvider;
import com.studentdropout.prediction.model.CounselorProfile;
import com.studentdropout.prediction.model.StudentProfile;
import com.studentdropout.prediction.model.User;
import com.studentdropout.prediction.repository.CounselorProfileRepository;
import com.studentdropout.prediction.repository.StudentProfileRepository;
import com.studentdropout.prediction.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StudentProfileRepository studentRepository;

    @Autowired
    private CounselorProfileRepository counselorRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtTokenProvider tokenProvider;

    @Transactional
    public Map<String, Object> registerStudent(Map<String, Object> payload) {
        String email = (String) payload.get("email");
        String password = (String) payload.get("password");
        String name = (String) payload.get("name");

        if (userRepository.findByEmail(email).isPresent()) {
            throw new RuntimeException("Email address is already in use");
        }

        User user = new User(email, passwordEncoder.encode(password), name, "STUDENT");
        user = userRepository.save(user);

        StudentProfile profile = new StudentProfile(user);
        // Default initial scores
        profile.setRiskCategory("LOW_RISK");
        profile.setRiskScore(10.0);
        profile.setConfidenceScore(95.0);
        profile.setReasons("Baseline profile created. Complete details for AI assessment.");
        profile.setSuggestions("Fill out educational, family, and economic factors in profile.");
        studentRepository.save(profile);

        Map<String, Object> response = new HashMap<>();
        response.put("message", "User registered successfully");
        response.put("userId", user.getId());
        return response;
    }

    public Map<String, Object> login(String email, String password, String role) {
        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isEmpty()) {
            throw new RuntimeException("Invalid email credentials");
        }

        User user = userOpt.get();
        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Invalid password credentials");
        }

        if (role != null && !user.getRole().equalsIgnoreCase(role)) {
            throw new RuntimeException("Access denied for role: " + role);
        }

        String token = tokenProvider.generateToken(user.getEmail(), user.getRole(), user.getId(), user.getName());

        Map<String, Object> response = new HashMap<>();
        response.put("token", token);
        response.put("role", user.getRole());
        response.put("userId", user.getId());
        response.put("name", user.getName());
        response.put("email", user.getEmail());
        return response;
    }
}
