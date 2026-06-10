package com.bloodbank.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.bloodbank.backend.entity.Hospital;
import com.bloodbank.backend.service.HospitalService;

@RestController
@RequestMapping("/api/hospitals")
@CrossOrigin(origins = "*")
public class HospitalController {

    @Autowired
    private HospitalService hospitalService;

    @PostMapping
    public Hospital addHospital(
            @RequestBody Hospital hospital
    ) {

        return hospitalService.saveHospital(
                hospital
        );

    }

    @GetMapping
    public List<Hospital> getAllHospitals() {

        return hospitalService.getAllHospitals();

    }

    @PutMapping("/{id}")
    public Hospital updateHospital(
            @PathVariable Long id,
            @RequestBody Hospital hospital
    ) {

        return hospitalService.updateHospital(
                id,
                hospital
        );

    }

    @DeleteMapping("/{id}")
    public void deleteHospital(
            @PathVariable Long id
    ) {

        hospitalService.deleteHospital(id);

    }

}