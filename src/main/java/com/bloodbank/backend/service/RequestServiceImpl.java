package com.bloodbank.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bloodbank.backend.entity.Request;
import com.bloodbank.backend.repository.InventoryRepository;
import com.bloodbank.backend.repository.RequestRepository;

@Service
public class RequestServiceImpl
        implements RequestService {

    @Autowired
    private RequestRepository requestRepository;

    @Autowired
    private InventoryRepository inventoryRepository;

    @Override
    public Request saveRequest(
            Request request
    ) {

        return requestRepository.save(
                request
        );

    }

    @Override
    public List<Request> getAllRequests() {

        return requestRepository.findAll();

    }

    @Override
    public Request approveRequest(
            Long requestId
    ) {

        List<Request> requests =
                requestRepository.findAll();

        for (Request request : requests) {

            if (request.getId()
                    .equals(requestId)) {

                request.setStatus(
                        "Approved"
                );

                inventoryRepository.reduceStock(
                        request.getBloodGroup(),
                        request.getUnitsRequested()
                );

                return requestRepository
                        .update(request);

            }
        }

        return null;

    }

    @Override
    public Request rejectRequest(
            Long requestId
    ) {

        List<Request> requests =
                requestRepository.findAll();

        for (Request request : requests) {

            if (request.getId()
                    .equals(requestId)) {

                request.setStatus(
                        "Rejected"
                );

                return requestRepository
                        .update(request);

            }
        }

        return null;

    }

}