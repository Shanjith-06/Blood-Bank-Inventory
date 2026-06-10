package com.bloodbank.backend.service;

import java.util.List;

import com.bloodbank.backend.entity.Hospital;

public interface HospitalService {

    Hospital saveHospital(
            Hospital hospital
    );

    List<Hospital> getAllHospitals();

    Hospital updateHospital(
            Long id,
            Hospital hospital
    );

    void deleteHospital(
            Long id
    );

}