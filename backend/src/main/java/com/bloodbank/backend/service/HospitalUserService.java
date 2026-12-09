package com.bloodbank.backend.service;

import java.util.List;

import com.bloodbank.backend.entity.HospitalUser;

public interface HospitalUserService {

    List<HospitalUser> getAllHospitalUsers();

    HospitalUser login(
            String username,
            String password
    );

    HospitalUser saveHospitalUser(
            HospitalUser hospitalUser
    );

}