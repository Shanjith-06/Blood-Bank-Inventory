package com.bloodbank.backend.service;

import java.util.List;

import com.bloodbank.backend.entity.Donor;

public interface DonorService {

    Donor saveDonor(
            Donor donor
    );

    List<Donor> getAllDonors();

    Donor updateDonor(
            Long id,
            Donor donor
    );

    void deleteDonor(
            Long id
    );

}