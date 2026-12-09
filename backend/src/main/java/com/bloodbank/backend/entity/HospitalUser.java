package com.bloodbank.backend.entity;

public class HospitalUser {

    private long id;
    private String hospitalName;
    private String username;
    private String password;
    private String email;
    private String phone;

    public HospitalUser() {
    }

    public HospitalUser(
            long id,
            String hospitalName,
            String username,
            String password,
            String email,
            String phone
    ) {
        this.id = id;
        this.hospitalName = hospitalName;
        this.username = username;
        this.password = password;
        this.email = email;
        this.phone = phone;
    }

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getHospitalName() {
        return hospitalName;
    }

    public void setHospitalName(String hospitalName) {
        this.hospitalName = hospitalName;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

}