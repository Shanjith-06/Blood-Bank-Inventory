package com.bloodbank.backend.repository;

import com.bloodbank.backend.entity.Request;
import com.bloodbank.backend.util.JsonStorageUtil;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Repository;

import java.io.File;
import java.util.ArrayList;
import java.util.List;

@Repository
public class RequestRepositoryImpl
        implements RequestRepository {

    private static final String FILE_PATH =
            "database/requests.json";

    private final ObjectMapper mapper =
            new ObjectMapper();

    @Override
    public Request save(Request request) {

        List<Request> requests =
                findAll();

        request.setId(
                System.currentTimeMillis()
        );

        requests.add(request);

        JsonStorageUtil.write(
                FILE_PATH,
                requests
        );

        return request;
    }

    @Override
    public Request update(Request request) {

        List<Request> requests =
                findAll();

        for (int i = 0; i < requests.size(); i++) {

            if (requests.get(i)
                    .getId()
                    .equals(request.getId())) {

                requests.set(i, request);

                break;
            }
        }

        JsonStorageUtil.write(
                FILE_PATH,
                requests
        );

        return request;
    }

    @Override
    public List<Request> findAll() {

        try {

            File file =
                    new File(FILE_PATH);

            if (!file.exists()) {

                return new ArrayList<>();

            }

            return mapper.readValue(
                    file,
                    new TypeReference<List<Request>>() {}
            );

        } catch (Exception e) {

            return new ArrayList<>();

        }

    }

}