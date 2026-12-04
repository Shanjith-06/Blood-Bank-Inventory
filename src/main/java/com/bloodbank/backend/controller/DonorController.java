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

import com.bloodbank.backend.entity.Donor;
import com.bloodbank.backend.service.DonorService;

@RestController
@RequestMapping("/api/donors")
@CrossOrigin(origins = "*")
public class DonorController {

    @Autowired
    private DonorService donorService;

    @PostMapping
    public Donor addDonor(
            @RequestBody Donor donor
    ) {

        return donorService.saveDonor(
                donor
        );

    }

    @GetMapping
    public List<Donor> getAllDonors() {

        return donorService.getAllDonors();

    }

    @PutMapping("/{id}")
    public Donor updateDonor(
            @PathVariable Long id,
            @RequestBody Donor donor
    ) {

        return donorService.updateDonor(
                id,
                donor
        );

    }

    @DeleteMapping("/{id}")
    public void deleteDonor(
            @PathVariable Long id
    ) {

        donorService.deleteDonor(id);

    }

}