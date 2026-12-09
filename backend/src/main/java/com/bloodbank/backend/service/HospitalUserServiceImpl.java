package com.bloodbank.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.bloodbank.backend.entity.HospitalUser;
import com.bloodbank.backend.repository.HospitalUserRepository;

@Service
public class HospitalUserServiceImpl implements HospitalUserService {

    private final HospitalUserRepository hospitalUserRepository;

    public HospitalUserServiceImpl(HospitalUserRepository hospitalUserRepository) {
        this.hospitalUserRepository = hospitalUserRepository;
    }

    @Override
    public List<HospitalUser> getAllHospitalUsers() {
        return hospitalUserRepository.findAll();
    }

    @Override
    public HospitalUser login(String username, String password) {
        HospitalUser user = hospitalUserRepository.findByUsername(username);

        if (user != null && user.getPassword().equals(password)) {
            return user;
        }

        return null;
    }

    @Override
    public HospitalUser saveHospitalUser(HospitalUser hospitalUser) {
        return hospitalUserRepository.save(hospitalUser);
    }
}