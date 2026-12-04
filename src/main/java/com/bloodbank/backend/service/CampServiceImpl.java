package com.bloodbank.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bloodbank.backend.entity.Camp;
import com.bloodbank.backend.repository.CampRepository;

@Service
public class CampServiceImpl
        implements CampService {

    @Autowired
    private CampRepository campRepository;

    @Override
    public Camp saveCamp(
            Camp camp
    ) {

        return campRepository.save(
                camp
        );

    }

    @Override
    public List<Camp> getAllCamps() {

        return campRepository.findAll();

    }

}