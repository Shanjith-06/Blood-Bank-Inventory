package com.bloodbank.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.bloodbank.backend.entity.HospitalUser;
import com.bloodbank.backend.service.HospitalUserService;

@RestController
@RequestMapping("/api/hospital-users")
@CrossOrigin(origins = "*")
public class HospitalUserController {

    private final HospitalUserService hospitalUserService;

    public HospitalUserController(HospitalUserService hospitalUserService) {
        this.hospitalUserService = hospitalUserService;
    }

    @GetMapping
    public List<HospitalUser> getAllHospitalUsers() {
        return hospitalUserService.getAllHospitalUsers();
    }

    @PostMapping
    public HospitalUser addHospitalUser(
            @RequestBody HospitalUser hospitalUser
    ) {
        return hospitalUserService.saveHospitalUser(hospitalUser);
    }

    @PostMapping("/login")
    public HospitalUser login(
            @RequestBody LoginRequest request
    ) {
        return hospitalUserService.login(
                request.getUsername(),
                request.getPassword()
        );
    }

    public static class LoginRequest {

        private String username;
        private String password;

        public String getUsername() {
            return username;
        }

        public void setUsername(String username) {
            this.username = username;
        }

        public String getPassword() {
            return password;
        }

        public void setPassword(String password) {
            this.password = password;
        }
    }
}