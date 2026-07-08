package com.studentdropout.prediction.model;

import jakarta.persistence.*;

@Entity
@Table(name = "student_profiles")
public class StudentProfile {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @OneToOne(cascade = {CascadeType.DETACH, CascadeType.MERGE, CascadeType.REFRESH, CascadeType.REMOVE}, fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", referencedColumnName = "id")
    private User user;
    
    @Column(unique = true, nullable = false)
    private String rollNo;
    
    private String department;
    private String year;
    private String semester;
    private String section;
    private String gender;
    private String dob;
    private String phone;
    
    private String parentName;
    private String parentPhone;
    
    @Column(columnDefinition = "TEXT")
    private String address;
    
    // Academic Metrics
    private int attendance;
    private int internalMarks;
    private double semGpa;
    private int assignmentScore;
    private int behavior;
    private String feeStatus; // "Paid", "Unpaid"
    private String health; // "Excellent", "Good", "Fair", "Poor"
    private String participation; // "Active", "Medium", "Low", "None"
    private double familyIncome;
    private double travelDistance;
    private double studyHours;
    private String placementInterest; // "Yes", "No"
    
    // AI Predictions
    private int riskScore; // 0 to 100
    private String riskCategory; // "SAFE", "MEDIUM_RISK", "HIGH_RISK"
    private int confidenceScore; // 0 to 100
    
    @Column(columnDefinition = "TEXT")
    private String reasons;
    
    @Column(columnDefinition = "TEXT")
    private String suggestion;

    // Constructors
    public StudentProfile() {}

    public StudentProfile(Long id, User user, String rollNo, String department, String year, String semester, String section, String gender, String dob, String phone, String parentName, String parentPhone, String address, int attendance, int internalMarks, double semGpa, int assignmentScore, int behavior, String feeStatus, String health, String participation, double familyIncome, double travelDistance, double studyHours, String placementInterest, int riskScore, String riskCategory, int confidenceScore, String reasons, String suggestion) {
        this.id = id;
        this.user = user;
        this.rollNo = rollNo;
        this.department = department;
        this.year = year;
        this.semester = semester;
        this.section = section;
        this.gender = gender;
        this.dob = dob;
        this.phone = phone;
        this.parentName = parentName;
        this.parentPhone = parentPhone;
        this.address = address;
        this.attendance = attendance;
        this.internalMarks = internalMarks;
        this.semGpa = semGpa;
        this.assignmentScore = assignmentScore;
        this.behavior = behavior;
        this.feeStatus = feeStatus;
        this.health = health;
        this.participation = participation;
        this.familyIncome = familyIncome;
        this.travelDistance = travelDistance;
        this.studyHours = studyHours;
        this.placementInterest = placementInterest;
        this.riskScore = riskScore;
        this.riskCategory = riskCategory;
        this.confidenceScore = confidenceScore;
        this.reasons = reasons;
        this.suggestion = suggestion;
    }

    // Builder Replacement
    public static StudentProfileBuilder builder() {
        return new StudentProfileBuilder();
    }

    public static class StudentProfileBuilder {
        private Long id;
        private User user;
        private String rollNo;
        private String department;
        private String year;
        private String semester;
        private String section;
        private String gender;
        private String dob;
        private String phone;
        private String parentName;
        private String parentPhone;
        private String address;
        private int attendance;
        private int internalMarks;
        private double semGpa;
        private int assignmentScore;
        private int behavior;
        private String feeStatus;
        private String health;
        private String participation;
        private double familyIncome;
        private double travelDistance;
        private double studyHours;
        private String placementInterest;
        private int riskScore;
        private String riskCategory;
        private int confidenceScore;
        private String reasons;
        private String suggestion;

        public StudentProfileBuilder id(Long id) { this.id = id; return this; }
        public StudentProfileBuilder user(User user) { this.user = user; return this; }
        public StudentProfileBuilder rollNo(String rollNo) { this.rollNo = rollNo; return this; }
        public StudentProfileBuilder department(String department) { this.department = department; return this; }
        public StudentProfileBuilder year(String year) { this.year = year; return this; }
        public StudentProfileBuilder semester(String semester) { this.semester = semester; return this; }
        public StudentProfileBuilder section(String section) { this.section = section; return this; }
        public StudentProfileBuilder gender(String gender) { this.gender = gender; return this; }
        public StudentProfileBuilder dob(String dob) { this.dob = dob; return this; }
        public StudentProfileBuilder phone(String phone) { this.phone = phone; return this; }
        public StudentProfileBuilder parentName(String parentName) { this.parentName = parentName; return this; }
        public StudentProfileBuilder parentPhone(String parentPhone) { this.parentPhone = parentPhone; return this; }
        public StudentProfileBuilder address(String address) { this.address = address; return this; }
        public StudentProfileBuilder attendance(int attendance) { this.attendance = attendance; return this; }
        public StudentProfileBuilder internalMarks(int internalMarks) { this.internalMarks = internalMarks; return this; }
        public StudentProfileBuilder semGpa(double semGpa) { this.semGpa = semGpa; return this; }
        public StudentProfileBuilder assignmentScore(int assignmentScore) { this.assignmentScore = assignmentScore; return this; }
        public StudentProfileBuilder behavior(int behavior) { this.behavior = behavior; return this; }
        public StudentProfileBuilder feeStatus(String feeStatus) { this.feeStatus = feeStatus; return this; }
        public StudentProfileBuilder health(String health) { this.health = health; return this; }
        public StudentProfileBuilder participation(String participation) { this.participation = participation; return this; }
        public StudentProfileBuilder familyIncome(double familyIncome) { this.familyIncome = familyIncome; return this; }
        public StudentProfileBuilder travelDistance(double travelDistance) { this.travelDistance = travelDistance; return this; }
        public StudentProfileBuilder studyHours(double studyHours) { this.studyHours = studyHours; return this; }
        public StudentProfileBuilder placementInterest(String placementInterest) { this.placementInterest = placementInterest; return this; }
        public StudentProfileBuilder riskScore(int riskScore) { this.riskScore = riskScore; return this; }
        public StudentProfileBuilder riskCategory(String riskCategory) { this.riskCategory = riskCategory; return this; }
        public StudentProfileBuilder confidenceScore(int confidenceScore) { this.confidenceScore = confidenceScore; return this; }
        public StudentProfileBuilder reasons(String reasons) { this.reasons = reasons; return this; }
        public StudentProfileBuilder suggestion(String suggestion) { this.suggestion = suggestion; return this; }

        public StudentProfile build() {
            return new StudentProfile(id, user, rollNo, department, year, semester, section, gender, dob, phone, parentName, parentPhone, address, attendance, internalMarks, semGpa, assignmentScore, behavior, feeStatus, health, participation, familyIncome, travelDistance, studyHours, placementInterest, riskScore, riskCategory, confidenceScore, reasons, suggestion);
        }
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public String getRollNo() { return rollNo; }
    public void setRollNo(String rollNo) { this.rollNo = rollNo; }

    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }

    public String getYear() { return year; }
    public void setYear(String year) { this.year = year; }

    public String getSemester() { return semester; }
    public void setSemester(String semester) { this.semester = semester; }

    public String getSection() { return section; }
    public void setSection(String section) { this.section = section; }

    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }

    public String getDob() { return dob; }
    public void setDob(String dob) { this.dob = dob; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getParentName() { return parentName; }
    public void setParentName(String parentName) { this.parentName = parentName; }

    public String getParentPhone() { return parentPhone; }
    public void setParentPhone(String parentPhone) { this.parentPhone = parentPhone; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public int getAttendance() { return attendance; }
    public void setAttendance(int attendance) { this.attendance = attendance; }

    public int getInternalMarks() { return internalMarks; }
    public void setInternalMarks(int internalMarks) { this.internalMarks = internalMarks; }

    public double getSemGpa() { return semGpa; }
    public void setSemGpa(double semGpa) { this.semGpa = semGpa; }

    public int getAssignmentScore() { return assignmentScore; }
    public void setAssignmentScore(int assignmentScore) { this.assignmentScore = assignmentScore; }

    public int getBehavior() { return behavior; }
    public void setBehavior(int behavior) { this.behavior = behavior; }

    public String getFeeStatus() { return feeStatus; }
    public void setFeeStatus(String feeStatus) { this.feeStatus = feeStatus; }

    public String getHealth() { return health; }
    public void setHealth(String health) { this.health = health; }

    public String getParticipation() { return participation; }
    public void setParticipation(String participation) { this.participation = participation; }

    public double getFamilyIncome() { return familyIncome; }
    public void setFamilyIncome(double familyIncome) { this.familyIncome = familyIncome; }

    public double getTravelDistance() { return travelDistance; }
    public void setTravelDistance(double travelDistance) { this.travelDistance = travelDistance; }

    public double getStudyHours() { return studyHours; }
    public void setStudyHours(double studyHours) { this.studyHours = studyHours; }

    public String getPlacementInterest() { return placementInterest; }
    public void setPlacementInterest(String placementInterest) { this.placementInterest = placementInterest; }

    public int getRiskScore() { return riskScore; }
    public void setRiskScore(int riskScore) { this.riskScore = riskScore; }

    public String getRiskCategory() { return riskCategory; }
    public void setRiskCategory(String riskCategory) { this.riskCategory = riskCategory; }

    public int getConfidenceScore() { return confidenceScore; }
    public void setConfidenceScore(int confidenceScore) { this.confidenceScore = confidenceScore; }

    public String getReasons() { return reasons; }
    public void setReasons(String reasons) { this.reasons = reasons; }

    public String getSuggestion() { return suggestion; }
    public void setSuggestion(String suggestion) { this.suggestion = suggestion; }
}
