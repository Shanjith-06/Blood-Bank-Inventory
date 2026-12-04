package com.bloodbank.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.bloodbank.backend.entity.BloodIssue;
import com.bloodbank.backend.service.BloodIssueService;

@RestController
@RequestMapping("/api/issues")
@CrossOrigin(origins = "*")
public class BloodIssueController {

    @Autowired
    private BloodIssueService
            bloodIssueService;

    @PostMapping
    public BloodIssue addIssue(
            @RequestBody BloodIssue issue
    ) {

        return bloodIssueService
                .saveIssue(issue);

    }

    @GetMapping
    public List<BloodIssue> getAllIssues() {

        return bloodIssueService
                .getAllIssues();

    }

}