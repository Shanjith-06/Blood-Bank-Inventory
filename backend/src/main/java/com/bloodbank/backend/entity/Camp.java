package com.bloodbank.backend.entity;

public class Camp {

    private Long id;
    private String campName;
    private String location;
    private String organizer;
    private String campDate;
    private int expectedDonors;

    public Camp() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCampName() {
        return campName;
    }

    public void setCampName(String campName) {
        this.campName = campName;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getOrganizer() {
        return organizer;
    }

    public void setOrganizer(String organizer) {
        this.organizer = organizer;
    }

    public String getCampDate() {
        return campDate;
    }

    public void setCampDate(String campDate) {
        this.campDate = campDate;
    }

    public int getExpectedDonors() {
        return expectedDonors;
    }

    public void setExpectedDonors(int expectedDonors) {
        this.expectedDonors = expectedDonors;
    }

}