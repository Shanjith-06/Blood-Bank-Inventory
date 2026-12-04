package com.bloodbank.backend.repository;

import java.util.List;

import com.bloodbank.backend.entity.BloodIssue;

public interface BloodIssueRepository {

    BloodIssue save(
            BloodIssue issue
    );

    List<BloodIssue> findAll();

}