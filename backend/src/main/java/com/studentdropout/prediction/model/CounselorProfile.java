package com.studentdropout.prediction.model;

import jakarta.persistence.*;

@Entity
@Table(name = "counselor_profiles")
public class CounselorProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    private String specialization;
    private int experience;
    private int activeStudentsCount = 0;

    public CounselorProfile() {}

    public CounselorProfile(User user, String specialization, int experience) {
        this.user = user;
        this.specialization = specialization;
        this.experience = experience;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public String getSpecialization() { return specialization; }
    public void setSpecialization(String specialization) { this.specialization = specialization; }
    public int getExperience() { return experience; }
    public void setExperience(int experience) { this.experience = experience; }
    public int getActiveStudentsCount() { return activeStudentsCount; }
    public void setActiveStudentsCount(int activeStudentsCount) { this.activeStudentsCount = activeStudentsCount; }
}
