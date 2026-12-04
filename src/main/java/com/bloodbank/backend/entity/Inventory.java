package com.bloodbank.backend.entity;

import lombok.Data;

@Data
public class Inventory {

    private Long id;

    private String bloodGroup;

    private Integer unitsAvailable;

    private String collectionDate;

    private String expiryDate;

}