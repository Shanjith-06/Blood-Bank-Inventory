package com.bloodbank.backend.repository;

import java.util.List;

import com.bloodbank.backend.entity.Hospital;

public interface HospitalRepository {

    Hospital save(Hospital hospital);

    List<Hospital> findAll();

    Hospital update(
            Long id,
            Hospital hospital
    );

    void delete(
            Long id
    );

}