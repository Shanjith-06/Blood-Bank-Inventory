package com.bloodbank.backend.repository;

import com.bloodbank.backend.entity.HospitalUser;
import com.bloodbank.backend.util.JsonStorageUtil;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Repository;

import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Repository
public class HospitalUserRepositoryImpl implements HospitalUserRepository {

    private static final String FILE_PATH =
            "database/hospitalUsers.json";

    private final ObjectMapper mapper =
            new ObjectMapper();

    @Override
    public List<HospitalUser> findAll() {
        try {
            File file = new File(FILE_PATH);

            if (!file.exists()) {
                return new ArrayList<>();
            }

            return mapper.readValue(
                    file,
                    new TypeReference<List<HospitalUser>>() {}
            );

        } catch (IOException | IllegalArgumentException e) {
            return new ArrayList<>();
        }
    }

    @Override
    public HospitalUser findByUsername(String username) {
        List<HospitalUser> users = findAll();

        for (HospitalUser user : users) {
            if (user.getUsername().equalsIgnoreCase(username)) {
                return user;
            }
        }

        return null;
    }

    @Override
    public HospitalUser save(HospitalUser hospitalUser) {
        List<HospitalUser> users = findAll();

        hospitalUser.setId(System.currentTimeMillis());
        users.add(hospitalUser);

        JsonStorageUtil.write(FILE_PATH, users);

        return hospitalUser;
    }
}