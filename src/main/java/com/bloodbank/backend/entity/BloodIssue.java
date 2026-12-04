package com.bloodbank.backend.entity;

import lombok.Data;

@Data
public class BloodIssue {

    private Long id;

    private String hospitalName;

    private String bloodGroup;

    private Integer unitsIssued;

    private String issueDate;

}