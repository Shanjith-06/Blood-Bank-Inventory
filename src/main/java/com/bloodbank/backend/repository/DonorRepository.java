package com.bloodbank.backend.repository;

import java.util.List;

import com.bloodbank.backend.entity.Donor;

public interface DonorRepository {

    Donor save(Donor donor);

    List<Donor> findAll();

    Donor update(Long id, Donor donor);

    void delete(Long id);

}