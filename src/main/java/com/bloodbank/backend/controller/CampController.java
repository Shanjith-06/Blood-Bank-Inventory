package com.bloodbank.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.bloodbank.backend.entity.Camp;
import com.bloodbank.backend.service.CampService;

@RestController
@RequestMapping("/api/camps")
@CrossOrigin(origins = "*")
public class CampController {

    @Autowired
    private CampService campService;

    @PostMapping
    public Camp addCamp(
            @RequestBody Camp camp
    ) {

        return campService.saveCamp(
                camp
        );

    }

    @GetMapping
    public List<Camp> getAllCamps() {

        return campService.getAllCamps();

    }

}