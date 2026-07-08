package com.studentdropout.prediction.controller;

import com.studentdropout.prediction.model.StudentProfile;
import com.studentdropout.prediction.repository.StudentProfileRepository;
import com.studentdropout.prediction.service.MlPredictionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {

    @Autowired
    private StudentProfileRepository studentRepository;

    @Autowired
    private MlPredictionService mlService;

    @GetMapping("/students")
    public ResponseEntity<List<StudentProfile>> getAllStudents() {
        return ResponseEntity.ok(studentRepository.findAll());
    }

    @GetMapping("/students/{id}")
    public ResponseEntity<?> getStudentById(@PathVariable Long id) {
        return studentRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/students")
    public ResponseEntity<?> saveStudent(@RequestBody StudentProfile profile) {
        return ResponseEntity.ok(studentRepository.save(profile));
    }

    @DeleteMapping("/students/{id}")
    public ResponseEntity<?> deleteStudent(@PathVariable Long id) {
        return studentRepository.findById(id)
                .map(s -> {
                    studentRepository.delete(s);
                    return ResponseEntity.ok(Map.of("success", true));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/predict/{id}")
    public ResponseEntity<?> runPrediction(@PathVariable Long id, @RequestBody Map<String, Object> params) {
        return studentRepository.findById(id)
                .map(s -> {
                    // Update variables from slide params
                    if (params.containsKey("attendance")) s.setAttendance(((Number) params.get("attendance")).intValue());
                    if (params.containsKey("internalMarks")) s.setInternalMarks(((Number) params.get("internalMarks")).intValue());
                    if (params.containsKey("semGpa")) s.setSemGpa(((Number) params.get("semGpa")).doubleValue());
                    if (params.containsKey("studyHours")) s.setStudyHours(((Number) params.get("studyHours")).doubleValue());
                    if (params.containsKey("familyIncome")) s.setFamilyIncome(((Number) params.get("familyIncome")).doubleValue());
                    if (params.containsKey("travelDistance")) s.setTravelDistance(((Number) params.get("travelDistance")).doubleValue());
                    if (params.containsKey("feeStatus")) s.setFeeStatus(params.get("feeStatus").toString());
                    
                    StudentProfile evaluated = mlService.evaluateRisk(s);
                    return ResponseEntity.ok(evaluated);
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
