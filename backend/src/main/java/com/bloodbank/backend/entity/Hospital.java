package com.bloodbank.backend.entity;

import lombok.Data;

@Data
public class Hospital {

    private Long id;

    private String hospitalName;

    private String contactPerson;

    private String email;

    private String phone;

    private String address;

}