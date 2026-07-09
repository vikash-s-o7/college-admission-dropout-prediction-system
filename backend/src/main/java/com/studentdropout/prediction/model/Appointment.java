package com.studentdropout.prediction.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "appointments")
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "student_id", nullable = false)
    private User student;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "counselor_id", nullable = false)
    private User counselor;

    @Column(nullable = false)
    private LocalDate date;

    @Column(nullable = false)
    private String time; // e.g. "10:00 AM", "02:30 PM"

    private String reason;
    private String status = "PENDING"; // PENDING, APPROVED, COMPLETED, CANCELLED
    private String videoLink;
    
    @Column(length = 2000)
    private String notes; // Counselor's session notes
    
    @Column(length = 2000)
    private String recommendations; // Career recommendations

    public Appointment() {}

    public Appointment(User student, User counselor, LocalDate date, String time, String reason) {
        this.student = student;
        this.counselor = counselor;
        this.date = date;
        this.time = time;
        this.reason = reason;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public User getStudent() { return student; }
    public void setStudent(User student) { this.student = student; }
    public User getCounselor() { return counselor; }
    public void setCounselor(User counselor) { this.counselor = counselor; }
    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }
    public String getTime() { return time; }
    public void setTime(String time) { this.time = time; }
    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getVideoLink() { return videoLink; }
    public void setVideoLink(String videoLink) { this.videoLink = videoLink; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    public String getRecommendations() { return recommendations; }
    public void setRecommendations(String recommendations) { this.recommendations = recommendations; }
}
