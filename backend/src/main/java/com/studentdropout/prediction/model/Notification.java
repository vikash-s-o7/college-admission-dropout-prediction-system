package com.studentdropout.prediction.model;

import jakarta.persistence.*;

@Entity
@Table(name = "notifications")
public class Notification {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private Long userId;
    
    @Column(columnDefinition = "TEXT")
    private String message;
    
    private String type; // "COUNSELING", "RISK", "EXAM", "ATTENDANCE"
    private String date;
    private boolean readStatus;

    // Constructors
    public Notification() {}

    public Notification(Long id, Long userId, String message, String type, String date, boolean readStatus) {
        this.id = id;
        this.userId = userId;
        this.message = message;
        this.type = type;
        this.date = date;
        this.readStatus = readStatus;
    }

    // Builder Replacement
    public static NotificationBuilder builder() {
        return new NotificationBuilder();
    }

    public static class NotificationBuilder {
        private Long id;
        private Long userId;
        private String message;
        private String type;
        private String date;
        private boolean readStatus;

        public NotificationBuilder id(Long id) { this.id = id; return this; }
        public NotificationBuilder userId(Long userId) { this.userId = userId; return this; }
        public NotificationBuilder message(String message) { this.message = message; return this; }
        public NotificationBuilder type(String type) { this.type = type; return this; }
        public NotificationBuilder date(String date) { this.date = date; return this; }
        public NotificationBuilder readStatus(boolean readStatus) { this.readStatus = readStatus; return this; }

        public Notification build() {
            return new Notification(id, userId, message, type, date, readStatus);
        }
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }

    public boolean isReadStatus() { return readStatus; }
    public void setReadStatus(boolean readStatus) { this.readStatus = readStatus; }
}
