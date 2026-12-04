package com.bloodbank.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bloodbank.backend.entity.BloodIssue;
import com.bloodbank.backend.repository.BloodIssueRepository;

@Service
public class BloodIssueServiceImpl
        implements BloodIssueService {

    @Autowired
    private BloodIssueRepository
            bloodIssueRepository;

    @Override
    public BloodIssue saveIssue(
            BloodIssue issue
    ) {

        return bloodIssueRepository
                .save(issue);

    }

    @Override
    public List<BloodIssue> getAllIssues() {

        return bloodIssueRepository
                .findAll();

    }

}