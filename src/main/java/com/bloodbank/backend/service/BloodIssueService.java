package com.bloodbank.backend.service;

import java.util.List;

import com.bloodbank.backend.entity.BloodIssue;

public interface BloodIssueService {

    BloodIssue saveIssue(
            BloodIssue issue
    );

    List<BloodIssue> getAllIssues();

}