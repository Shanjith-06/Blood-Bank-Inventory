package com.bloodbank.backend.repository;

import com.bloodbank.backend.entity.Donor;
import com.bloodbank.backend.util.JsonStorageUtil;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.core.type.TypeReference;
import org.springframework.stereotype.Repository;

import java.io.File;
import java.util.ArrayList;
import java.util.List;

@Repository
public class DonorRepositoryImpl
        implements DonorRepository {

    private static final String FILE_PATH =
            "database/donors.json";

    private final ObjectMapper mapper =
            new ObjectMapper();

    @Override
    public Donor save(Donor donor) {

        List<Donor> donors =
                findAll();

        donor.setId(
                System.currentTimeMillis()
        );

        donors.add(donor);

        JsonStorageUtil.write(
                FILE_PATH,
                donors
        );

        return donor;

    }

    @Override
    public List<Donor> findAll() {

        try {

            File file =
                    new File(FILE_PATH);

            if (!file.exists()) {

                return new ArrayList<>();

            }

            return mapper.readValue(
                    file,
                    new TypeReference<List<Donor>>() {}
            );

        } catch (Exception e) {

            return new ArrayList<>();

        }

    }

    @Override
    public Donor update(
            Long id,
            Donor updatedDonor
    ) {

        List<Donor> donors =
                findAll();

        for (Donor donor : donors) {

            if (
                donor.getId()
                .equals(id)
            ) {

                donor.setName(
                        updatedDonor.getName()
                );

                donor.setAge(
                        updatedDonor.getAge()
                );

                donor.setGender(
                        updatedDonor.getGender()
                );

                donor.setBloodGroup(
                        updatedDonor.getBloodGroup()
                );

                donor.setPhone(
                        updatedDonor.getPhone()
                );

                donor.setEmail(
                        updatedDonor.getEmail()
                );

                donor.setAddress(
                        updatedDonor.getAddress()
                );

                JsonStorageUtil.write(
                        FILE_PATH,
                        donors
                );

                return donor;

            }

        }

        return null;

    }

    @Override
    public void delete(
            Long id
    ) {

        List<Donor> donors =
                findAll();

        donors.removeIf(
                donor ->
                        donor.getId()
                                .equals(id)
        );

        JsonStorageUtil.write(
                FILE_PATH,
                donors
        );

    }

}