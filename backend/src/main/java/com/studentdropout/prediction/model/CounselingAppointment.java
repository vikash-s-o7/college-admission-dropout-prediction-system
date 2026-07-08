package com.studentdropout.prediction.model;

import jakarta.persistence.*;

@Entity
@Table(name = "counseling_appointments")
public class CounselingAppointment {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private Long studentId;
    private String studentName;
    private String counselor;
    private String date;
    private String time;
    private String reason;
    private String mode; // "Online", "Offline"
    private String status; // "PENDING", "APPROVED", "COMPLETED"
    
    @Column(columnDefinition = "TEXT")
    private String notes;
    
    @Column(columnDefinition = "TEXT")
    private String recommendations;
    
    private String followUpDate;

    // Constructors
    public CounselingAppointment() {}

    public CounselingAppointment(Long id, Long studentId, String studentName, String counselor, String date, String time, String reason, String mode, String status, String notes, String recommendations, String followUpDate) {
        this.id = id;
        this.studentId = studentId;
        this.studentName = studentName;
        this.counselor = counselor;
        this.date = date;
        this.time = time;
        this.reason = reason;
        this.mode = mode;
        this.status = status;
        this.notes = notes;
        this.recommendations = recommendations;
        this.followUpDate = followUpDate;
    }

    // Builder Replacement
    public static CounselingAppointmentBuilder builder() {
        return new CounselingAppointmentBuilder();
    }

    public static class CounselingAppointmentBuilder {
        private Long id;
        private Long studentId;
        private String studentName;
        private String counselor;
        private String date;
        private String time;
        private String reason;
        private String mode;
        private String status;
        private String notes;
        private String recommendations;
        private String followUpDate;

        public CounselingAppointmentBuilder id(Long id) { this.id = id; return this; }
        public CounselingAppointmentBuilder studentId(Long studentId) { this.studentId = studentId; return this; }
        public CounselingAppointmentBuilder studentName(String studentName) { this.studentName = studentName; return this; }
        public CounselingAppointmentBuilder counselor(String counselor) { this.counselor = counselor; return this; }
        public CounselingAppointmentBuilder date(String date) { this.date = date; return this; }
        public CounselingAppointmentBuilder time(String time) { this.time = time; return this; }
        public CounselingAppointmentBuilder reason(String reason) { this.reason = reason; return this; }
        public CounselingAppointmentBuilder mode(String mode) { this.mode = mode; return this; }
        public CounselingAppointmentBuilder status(String status) { this.status = status; return this; }
        public CounselingAppointmentBuilder notes(String notes) { this.notes = notes; return this; }
        public CounselingAppointmentBuilder recommendations(String recommendations) { this.recommendations = recommendations; return this; }
        public CounselingAppointmentBuilder followUpDate(String followUpDate) { this.followUpDate = followUpDate; return this; }

        public CounselingAppointment build() {
            return new CounselingAppointment(id, studentId, studentName, counselor, date, time, reason, mode, status, notes, recommendations, followUpDate);
        }
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }

    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }

    public String getCounselor() { return counselor; }
    public void setCounselor(String counselor) { this.counselor = counselor; }

    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }

    public String getTime() { return time; }
    public void setTime(String time) { this.time = time; }

    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }

    public String getMode() { return mode; }
    public void setMode(String mode) { this.mode = mode; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }

    public String getRecommendations() { return recommendations; }
    public void setRecommendations(String recommendations) { this.recommendations = recommendations; }

    public String getFollowUpDate() { return followUpDate; }
    public void setFollowUpDate(String followUpDate) { this.followUpDate = followUpDate; }
}
