package com.studentdropout.prediction.model;

import jakarta.persistence.*;

@Entity
@Table(name = "colleges")
public class College {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private double cutoff;
    private String location;
    private double fees;
    private String hostelFacilities; // Yes, No
    private double placementRate;
    private String transportFacilities; // Yes, No

    public College() {}

    public College(String name, double cutoff, String location, double fees, String hostelFacilities, double placementRate, String transportFacilities) {
        this.name = name;
        this.cutoff = cutoff;
        this.location = location;
        this.fees = fees;
        this.hostelFacilities = hostelFacilities;
        this.placementRate = placementRate;
        this.transportFacilities = transportFacilities;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public double getCutoff() { return cutoff; }
    public void setCutoff(double cutoff) { this.cutoff = cutoff; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public double getFees() { return fees; }
    public void setFees(double fees) { this.fees = fees; }
    public String getHostelFacilities() { return hostelFacilities; }
    public void setHostelFacilities(String hostelFacilities) { this.hostelFacilities = hostelFacilities; }
    public double getPlacementRate() { return placementRate; }
    public void setPlacementRate(double placementRate) { this.placementRate = placementRate; }
    public String getTransportFacilities() { return transportFacilities; }
    public void setTransportFacilities(String transportFacilities) { this.transportFacilities = transportFacilities; }
}
