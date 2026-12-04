package com.bloodbank.backend.service;

import java.util.List;

import com.bloodbank.backend.entity.Camp;

public interface CampService {

    Camp saveCamp(
            Camp camp
    );

    List<Camp> getAllCamps();

}