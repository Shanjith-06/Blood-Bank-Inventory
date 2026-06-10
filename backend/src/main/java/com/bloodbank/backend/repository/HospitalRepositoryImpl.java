package com.bloodbank.backend.repository;

import com.bloodbank.backend.entity.Hospital;
import com.bloodbank.backend.util.JsonStorageUtil;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Repository;

import java.io.File;
import java.util.ArrayList;
import java.util.List;

@Repository
public class HospitalRepositoryImpl
        implements HospitalRepository {

    private static final String FILE_PATH =
            "database/hospitals.json";

    private final ObjectMapper mapper =
            new ObjectMapper();

    @Override
    public Hospital save(Hospital hospital) {

        List<Hospital> hospitals =
                findAll();

        hospital.setId(
                System.currentTimeMillis()
        );

        hospitals.add(hospital);

        JsonStorageUtil.write(
                FILE_PATH,
                hospitals
        );

        return hospital;
    }

    @Override
    public List<Hospital> findAll() {

        try {

            File file =
                    new File(FILE_PATH);

            if (!file.exists()) {

                return new ArrayList<>();

            }

            return mapper.readValue(
                    file,
                    new TypeReference<List<Hospital>>() {}
            );

        } catch (Exception e) {

            return new ArrayList<>();

        }

    }

    @Override
    public Hospital update(
            Long id,
            Hospital updatedHospital
    ) {

        List<Hospital> hospitals =
                findAll();

        for (Hospital hospital : hospitals) {

            if (
                hospital.getId()
                        .equals(id)
            ) {

                hospital.setHospitalName(
                        updatedHospital.getHospitalName()
                );

                hospital.setContactPerson(
                        updatedHospital.getContactPerson()
                );

                hospital.setEmail(
                        updatedHospital.getEmail()
                );

                hospital.setPhone(
                        updatedHospital.getPhone()
                );

                hospital.setAddress(
                        updatedHospital.getAddress()
                );

                JsonStorageUtil.write(
                        FILE_PATH,
                        hospitals
                );

                return hospital;

            }

        }

        return null;

    }

    @Override
    public void delete(
            Long id
    ) {

        List<Hospital> hospitals =
                findAll();

        hospitals.removeIf(
                hospital ->
                        hospital.getId()
                                .equals(id)
        );

        JsonStorageUtil.write(
                FILE_PATH,
                hospitals
        );

    }

}