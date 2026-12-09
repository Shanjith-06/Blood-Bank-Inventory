package com.bloodbank.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.bloodbank.backend.entity.Request;
import com.bloodbank.backend.repository.InventoryRepository;
import com.bloodbank.backend.repository.RequestRepository;

@Service
public class RequestServiceImpl implements RequestService {

    private final RequestRepository requestRepository;
    private final InventoryRepository inventoryRepository;

    public RequestServiceImpl(RequestRepository requestRepository, InventoryRepository inventoryRepository) {
        this.requestRepository = requestRepository;
        this.inventoryRepository = inventoryRepository;
    }

    @Override
    public Request saveRequest(Request request) {
        return requestRepository.save(request);
    }

    @Override
    public List<Request> getAllRequests() {
        return requestRepository.findAll();
    }

    @Override
    public Request approveRequest(Long requestId) {
        List<Request> requests = requestRepository.findAll();

        for (Request request : requests) {
            if (request.getId().equals(requestId)) {
                request.setStatus("Approved");
                request.setApprovedBy("Administrator");
                request.setApprovedDate(java.time.LocalDate.now().toString());

                inventoryRepository.reduceStock(
                        request.getBloodGroup(),
                        request.getUnitsRequested()
                );

                return requestRepository.update(request);
            }
        }

        return null;
    }

    @Override
    public Request rejectRequest(Long requestId) {
        List<Request> requests = requestRepository.findAll();

        for (Request request : requests) {
            if (request.getId().equals(requestId)) {
                request.setStatus("Rejected");
                request.setApprovedBy("Administrator");
                request.setApprovedDate(java.time.LocalDate.now().toString());
                return requestRepository.update(request);
            }
        }

        return null;
    }
}