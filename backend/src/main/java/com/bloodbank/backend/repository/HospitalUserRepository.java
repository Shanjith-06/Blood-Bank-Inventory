package com.bloodbank.backend.repository;

import java.util.List;

import com.bloodbank.backend.entity.HospitalUser;

public interface HospitalUserRepository {

    List<HospitalUser> findAll();

    HospitalUser findByUsername(String username);

    HospitalUser save(HospitalUser hospitalUser);

}