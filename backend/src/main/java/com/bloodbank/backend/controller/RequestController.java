package com.bloodbank.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.bloodbank.backend.entity.Request;
import com.bloodbank.backend.service.RequestService;

@RestController
@RequestMapping("/api/requests")
@CrossOrigin(origins = "*")
public class RequestController {

    @Autowired
    private RequestService requestService;

    @PostMapping
    public Request addRequest(
            @RequestBody Request request
    ) {

        request.setStatus("Pending");

        return requestService.saveRequest(
                request
        );

    }

    @GetMapping
    public List<Request> getAllRequests() {

        return requestService.getAllRequests();

    }

    @PutMapping("/approve/{id}")
    public Request approveRequest(
            @PathVariable Long id
    ) {

        return requestService
                .approveRequest(id);

    }

    @PutMapping("/reject/{id}")
    public Request rejectRequest(
            @PathVariable Long id
    ) {

        return requestService
                .rejectRequest(id);

    }

}