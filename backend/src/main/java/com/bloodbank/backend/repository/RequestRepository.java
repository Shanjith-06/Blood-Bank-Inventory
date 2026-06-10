package com.bloodbank.backend.repository;

import java.util.List;

import com.bloodbank.backend.entity.Request;

public interface RequestRepository {

    Request save(Request request);

    Request update(Request request);

    List<Request> findAll();

}