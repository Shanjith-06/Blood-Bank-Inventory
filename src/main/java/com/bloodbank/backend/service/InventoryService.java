package com.bloodbank.backend.service;

import java.util.List;

import com.bloodbank.backend.entity.Inventory;

public interface InventoryService {

    Inventory saveInventory(
            Inventory inventory
    );

    List<Inventory> getAllInventory();

}