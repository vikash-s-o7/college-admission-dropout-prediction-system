package com.studentdropout.prediction.controller;

import com.studentdropout.prediction.model.CounselingAppointment;
import com.studentdropout.prediction.repository.CounselingAppointmentRepository;
import com.studentdropout.prediction.service.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/counseling")
@CrossOrigin(origins = "http://localhost:5173")
public class CounselingController {

    @Autowired
    private CounselingAppointmentRepository appointmentRepository;

    @Autowired
    private NotificationService notificationService;

    @GetMapping
    public ResponseEntity<List<CounselingAppointment>> getAllAppointments() {
        return ResponseEntity.ok(appointmentRepository.findAll());
    }

    @PostMapping
    public ResponseEntity<?> bookAppointment(@RequestBody CounselingAppointment app) {
        app.setStatus("PENDING");
        CounselingAppointment saved = appointmentRepository.save(app);
        
        // Send alert
        notificationService.createNotification(
                app.getStudentId(), 
                "Your appointment request with " + app.getCounselor() + " has been booked.", 
                "COUNSELING"
        );
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateAppointment(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        return appointmentRepository.findById(id)
                .map(app -> {
                    if (payload.containsKey("status")) app.setStatus(payload.get("status"));
                    if (payload.containsKey("notes")) app.setNotes(payload.get("notes"));
                    if (payload.containsKey("recommendations")) app.setRecommendations(payload.get("recommendations"));
                    if (payload.containsKey("followUpDate")) app.setFollowUpDate(payload.get("followUpDate"));
                    
                    CounselingAppointment saved = appointmentRepository.save(app);
                    
                    // Alert student
                    notificationService.createNotification(
                            app.getStudentId(),
                            "Confidential advice logged for your session on " + app.getDate() + " status: " + app.getStatus(),
                            "COUNSELING"
                    );
                    return ResponseEntity.ok(saved);
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
