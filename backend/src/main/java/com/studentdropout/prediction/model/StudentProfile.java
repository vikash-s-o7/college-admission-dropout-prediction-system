package com.studentdropout.prediction.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "student_profiles")
public class StudentProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    // Personal Details
    private int age;
    private String gender;
    private String address;
    private String district;
    private String areaType; // RURAL, URBAN

    // Academic Details
    private double mark10th;
    private double mark12th;
    private double attendance;
    private String arrearHistory; // Yes, No

    // Family Details
    private String parentEducation;
    private String parentOccupation;
    private double familyIncome;
    private double studyHours;
    private String studyInterest;

    // Economic & Social Details
    private String financialProblems; // Yes, No
    private String earlyMarriageRisk; // Yes, No
    private String familySupport; // Yes, No
    private String workingStudent; // Yes, No
    private String healthIssues; // Yes, No
    private String internetAccess; // Yes, No

    // Career Details
    private String interestedCourse;
    private String interestedCollege;
    private String careerGoal;
    private double entranceScore;

    // AI Prediction Cache
    private double riskScore;
    private String riskCategory; // LOW_RISK, MEDIUM_RISK, HIGH_RISK
    private double confidenceScore;
    
    @Column(length = 2000)
    private String reasons; // Comma separated or text
    
    @Column(length = 2000)
    private String suggestions; // Comma separated or text

    public StudentProfile() {}

    public StudentProfile(User user) {
        this.user = user;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public int getAge() { return age; }
    public void setAge(int age) { this.age = age; }
    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public String getDistrict() { return district; }
    public void setDistrict(String district) { this.district = district; }
    public String getAreaType() { return areaType; }
    public void setAreaType(String areaType) { this.areaType = areaType; }
    public double getMark10th() { return mark10th; }
    public void setMark10th(double mark10th) { this.mark10th = mark10th; }
    public double getMark12th() { return mark12th; }
    public void setMark12th(double mark12th) { this.mark12th = mark12th; }
    public double getAttendance() { return attendance; }
    public void setAttendance(double attendance) { this.attendance = attendance; }
    public String getArrearHistory() { return arrearHistory; }
    public void setArrearHistory(String arrearHistory) { this.arrearHistory = arrearHistory; }
    public String getParentEducation() { return parentEducation; }
    public void setParentEducation(String parentEducation) { this.parentEducation = parentEducation; }
    public String getParentOccupation() { return parentOccupation; }
    public void setParentOccupation(String parentOccupation) { this.parentOccupation = parentOccupation; }
    public double getFamilyIncome() { return familyIncome; }
    public void setFamilyIncome(double familyIncome) { this.familyIncome = familyIncome; }
    public double getStudyHours() { return studyHours; }
    public void setStudyHours(double studyHours) { this.studyHours = studyHours; }
    public String getStudyInterest() { return studyInterest; }
    public void setStudyInterest(String studyInterest) { this.studyInterest = studyInterest; }
    public String getFinancialProblems() { return financialProblems; }
    public void setFinancialProblems(String financialProblems) { this.financialProblems = financialProblems; }
    public String getEarlyMarriageRisk() { return earlyMarriageRisk; }
    public void setEarlyMarriageRisk(String earlyMarriageRisk) { this.earlyMarriageRisk = earlyMarriageRisk; }
    public String getFamilySupport() { return familySupport; }
    public void setFamilySupport(String familySupport) { this.familySupport = familySupport; }
    public String getWorkingStudent() { return workingStudent; }
    public void setWorkingStudent(String workingStudent) { this.workingStudent = workingStudent; }
    public String getHealthIssues() { return healthIssues; }
    public void setHealthIssues(String healthIssues) { this.healthIssues = healthIssues; }
    public String getInternetAccess() { return internetAccess; }
    public void setInternetAccess(String internetAccess) { this.internetAccess = internetAccess; }
    public String getInterestedCourse() { return interestedCourse; }
    public void setInterestedCourse(String interestedCourse) { this.interestedCourse = interestedCourse; }
    public String getInterestedCollege() { return interestedCollege; }
    public void setInterestedCollege(String interestedCollege) { this.interestedCollege = interestedCollege; }
    public String getCareerGoal() { return careerGoal; }
    public void setCareerGoal(String careerGoal) { this.careerGoal = careerGoal; }
    public double getEntranceScore() { return entranceScore; }
    public void setEntranceScore(double entranceScore) { this.entranceScore = entranceScore; }
    public double getRiskScore() { return riskScore; }
    public void setRiskScore(double riskScore) { this.riskScore = riskScore; }
    public String getRiskCategory() { return riskCategory; }
    public void setRiskCategory(String riskCategory) { this.riskCategory = riskCategory; }
    public double getConfidenceScore() { return confidenceScore; }
    public void setConfidenceScore(double confidenceScore) { this.confidenceScore = confidenceScore; }
    public String getReasons() { return reasons; }
    public void setReasons(String reasons) { this.reasons = reasons; }
    public String getSuggestions() { return suggestions; }
    public void setSuggestions(String suggestions) { this.suggestions = suggestions; }
}
