package com.bloodbank.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bloodbank.backend.entity.Inventory;
import com.bloodbank.backend.repository.InventoryRepository;

@Service
public class InventoryServiceImpl
        implements InventoryService {

    @Autowired
    private InventoryRepository inventoryRepository;

    @Override
    public Inventory saveInventory(
            Inventory inventory
    ) {

        return inventoryRepository.save(
                inventory
        );

    }

    @Override
    public List<Inventory> getAllInventory() {

        return inventoryRepository.findAll();

    }

}