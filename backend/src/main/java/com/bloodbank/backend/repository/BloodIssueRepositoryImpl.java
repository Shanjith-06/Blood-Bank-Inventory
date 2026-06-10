package com.bloodbank.backend.repository;

import com.bloodbank.backend.entity.BloodIssue;
import com.bloodbank.backend.util.JsonStorageUtil;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Repository;

import java.io.File;
import java.util.ArrayList;
import java.util.List;

@Repository
public class BloodIssueRepositoryImpl
        implements BloodIssueRepository {

    private static final String FILE_PATH =
            "database/issues.json";

    private final ObjectMapper mapper =
            new ObjectMapper();

    @Override
    public BloodIssue save(
            BloodIssue issue
    ) {

        List<BloodIssue> issues =
                findAll();

        issue.setId(
                System.currentTimeMillis()
        );

        issues.add(issue);

        JsonStorageUtil.write(
                FILE_PATH,
                issues
        );

        return issue;

    }

    @Override
    public List<BloodIssue> findAll() {

        try {

            File file =
                    new File(FILE_PATH);

            if(!file.exists()) {

                return new ArrayList<>();

            }

            return mapper.readValue(
                    file,
                    new TypeReference<List<BloodIssue>>() {}
            );

        } catch (Exception e) {

            return new ArrayList<>();

        }

    }

}