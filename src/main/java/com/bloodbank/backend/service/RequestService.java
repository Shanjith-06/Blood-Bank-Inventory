package com.bloodbank.backend.service;

import java.util.List;

import com.bloodbank.backend.entity.Request;

public interface RequestService {

    Request saveRequest(
            Request request
    );

    List<Request> getAllRequests();

    Request approveRequest(
            Long requestId
    );

    Request rejectRequest(
            Long requestId
    );

}