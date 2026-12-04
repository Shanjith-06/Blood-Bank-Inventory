package com.bloodbank.backend.repository;

import java.util.List;

import com.bloodbank.backend.entity.Camp;

public interface CampRepository {

    Camp save(Camp camp);

    List<Camp> findAll();

}