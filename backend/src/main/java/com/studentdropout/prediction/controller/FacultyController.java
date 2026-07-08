package com.studentdropout.prediction.controller;

import com.studentdropout.prediction.model.User;
import com.studentdropout.prediction.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/faculty")
@CrossOrigin(origins = "http://localhost:5173")
public class FacultyController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @GetMapping
    public ResponseEntity<List<User>> getAllFaculty() {
        return ResponseEntity.ok(userRepository.findByRole(User.Role.FACULTY));
    }

    @PostMapping
    public ResponseEntity<?> saveFaculty(@RequestBody User faculty) {
        // Enforce FACULTY role
        faculty.setRole(User.Role.FACULTY);
        
        // If it's a new faculty, encode a default password
        if (faculty.getId() == null) {
            faculty.setPassword(passwordEncoder.encode("password"));
        } else {
            // Keep the old password if it's not provided or updated
            User existing = userRepository.findById(faculty.getId()).orElse(null);
            if (existing != null) {
                faculty.setPassword(existing.getPassword());
            }
        }
        
        return ResponseEntity.ok(userRepository.save(faculty));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteFaculty(@PathVariable Long id) {
        return userRepository.findById(id)
                .map(f -> {
                    userRepository.delete(f);
                    return ResponseEntity.ok(Map.of("success", true));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
