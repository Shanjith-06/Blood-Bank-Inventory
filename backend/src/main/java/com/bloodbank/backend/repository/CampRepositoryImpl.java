package com.bloodbank.backend.repository;

import com.bloodbank.backend.entity.Camp;
import com.bloodbank.backend.util.JsonStorageUtil;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Repository;

import java.io.File;
import java.util.ArrayList;
import java.util.List;

@Repository
public class CampRepositoryImpl
        implements CampRepository {

    private static final String FILE_PATH =
            "database/camps.json";

    private final ObjectMapper mapper =
            new ObjectMapper();

    @Override
    public Camp save(Camp camp) {

        List<Camp> camps =
                findAll();

        camp.setId(
                System.currentTimeMillis()
        );

        camps.add(camp);

        JsonStorageUtil.write(
                FILE_PATH,
                camps
        );

        return camp;

    }

    @Override
    public List<Camp> findAll() {

        try {

            File file =
                    new File(FILE_PATH);

            if (!file.exists()) {

                return new ArrayList<>();

            }

            return mapper.readValue(
                    file,
                    new TypeReference<List<Camp>>() {}
            );

        } catch (Exception e) {

            return new ArrayList<>();

        }

    }

}