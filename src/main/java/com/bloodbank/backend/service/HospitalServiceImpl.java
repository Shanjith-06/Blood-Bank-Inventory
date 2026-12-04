package com.bloodbank.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bloodbank.backend.entity.Hospital;
import com.bloodbank.backend.repository.HospitalRepository;

@Service
public class HospitalServiceImpl
        implements HospitalService {

    @Autowired
    private HospitalRepository hospitalRepository;

    @Override
    public Hospital saveHospital(
            Hospital hospital
    ) {

        return hospitalRepository.save(
                hospital
        );

    }

    @Override
    public List<Hospital> getAllHospitals() {

        return hospitalRepository.findAll();

    }

    @Override
    public Hospital updateHospital(
            Long id,
            Hospital hospital
    ) {

        return hospitalRepository.update(
                id,
                hospital
        );

    }

    @Override
    public void deleteHospital(
            Long id
    ) {

        hospitalRepository.delete(id);

    }

}