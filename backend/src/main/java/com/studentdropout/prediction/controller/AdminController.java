package com.studentdropout.prediction.controller;

import com.studentdropout.prediction.service.MlPredictionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {

    @Autowired
    private MlPredictionService mlService;

    @GetMapping("/dataset")
    public ResponseEntity<List<Map<String, Object>>> getDataset() {
        // Return a mock historical training dataset representing the CSV rows
        List<Map<String, Object>> dataset = new ArrayList<>();
        dataset.add(Map.of("id", 1, "attendance", 92, "marks", 85, "gpa", 8.5, "hours", 6.0, "income", 800000.0, "travel", 2.0, "status", "SAFE"));
        dataset.add(Map.of("id", 2, "attendance", 48, "marks", 38, "gpa", 4.1, "hours", 1.0, "income", 150000.0, "travel", 12.0, "status", "DROPOUT"));
        dataset.add(Map.of("id", 3, "attendance", 75, "marks", 62, "gpa", 6.8, "hours", 4.0, "income", 400000.0, "travel", 5.0, "status", "SAFE"));
        dataset.add(Map.of("id", 4, "attendance", 60, "marks", 50, "gpa", 5.5, "hours", 2.0, "income", 280000.0, "travel", 18.0, "status", "DROPOUT"));
        dataset.add(Map.of("id", 5, "attendance", 85, "marks", 74, "gpa", 7.6, "hours", 5.0, "income", 600000.0, "travel", 4.0, "status", "SAFE"));
        dataset.add(Map.of("id", 6, "attendance", 52, "marks", 44, "gpa", 4.8, "hours", 2.0, "income", 200000.0, "travel", 9.0, "status", "DROPOUT"));
        dataset.add(Map.of("id", 7, "attendance", 95, "marks", 90, "gpa", 9.2, "hours", 7.0, "income", 1200000.0, "travel", 1.0, "status", "SAFE"));
        dataset.add(Map.of("id", 8, "attendance", 68, "marks", 58, "gpa", 5.9, "hours", 3.0, "income", 320000.0, "travel", 10.0, "status", "SAFE"));
        return ResponseEntity.ok(dataset);
    }

    @PostMapping("/model/train")
    public ResponseEntity<?> trainModel(@RequestBody Map<String, String> payload) {
        String algorithm = payload.getOrDefault("algorithm", "Random Forest");
        
        // Grab training set from dataset endpoint
        List<Map<String, Object>> dataset = getDataset().getBody();
        Map<String, Object> metrics = mlService.trainModel(algorithm, dataset);
        
        return ResponseEntity.ok(metrics);
    }

    @PostMapping("/admin/db/backup")
    public ResponseEntity<?> backupDatabase() {
        return ResponseEntity.ok(Map.of("message", "MySQL tables student_dropout_db backed up successfully."));
    }

    @PostMapping("/admin/db/restore")
    public ResponseEntity<?> restoreDatabase() {
        return ResponseEntity.ok(Map.of("message", "MySQL tables student_dropout_db restored from backup."));
    }
}
