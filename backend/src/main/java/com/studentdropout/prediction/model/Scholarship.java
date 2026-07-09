package com.studentdropout.prediction.model;

import jakarta.persistence.*;

@Entity
@Table(name = "scholarships")
public class Scholarship {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String type; // e.g. Central, State, Community
    private double amount;
    private double minimumGpa;
    private double maxFamilyIncome;
    private String deadline;
    private String link;
    
    @Column(length = 2000)
    private String description;

    public Scholarship() {}

    public Scholarship(String name, String type, double amount, double minimumGpa, double maxFamilyIncome, String deadline, String link, String description) {
        this.name = name;
        this.type = type;
        this.amount = amount;
        this.minimumGpa = minimumGpa;
        this.maxFamilyIncome = maxFamilyIncome;
        this.deadline = deadline;
        this.link = link;
        this.description = description;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public double getAmount() { return amount; }
    public void setAmount(double amount) { this.amount = amount; }
    public double getMinimumGpa() { return minimumGpa; }
    public void setMinimumGpa(double minimumGpa) { this.minimumGpa = minimumGpa; }
    public double getMaxFamilyIncome() { return maxFamilyIncome; }
    public void setMaxFamilyIncome(double maxFamilyIncome) { this.maxFamilyIncome = maxFamilyIncome; }
    public String getDeadline() { return deadline; }
    public void setDeadline(String deadline) { this.deadline = deadline; }
    public String getLink() { return link; }
    public void setLink(String link) { this.link = link; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
