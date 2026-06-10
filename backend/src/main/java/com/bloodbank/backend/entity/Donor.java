package com.bloodbank.backend.entity;

import lombok.Data;

@Data
public class Donor {

    private Long id;

    private String name;

    private Integer age;

    private String gender;

    private String bloodGroup;

    private String phone;

    private String email;

    private String address;
}