package com.bloodbank.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bloodbank.backend.entity.Donor;
import com.bloodbank.backend.repository.DonorRepository;

@Service
public class DonorServiceImpl
        implements DonorService {

    @Autowired
    private DonorRepository donorRepository;

    @Override
    public Donor saveDonor(
            Donor donor
    ) {

        return donorRepository.save(
                donor
        );

    }

    @Override
    public List<Donor> getAllDonors() {

        return donorRepository.findAll();

    }

    @Override
    public Donor updateDonor(
            Long id,
            Donor donor
    ) {

        return donorRepository.update(
                id,
                donor
        );

    }

    @Override
    public void deleteDonor(
            Long id
    ) {

        donorRepository.delete(id);

    }

}