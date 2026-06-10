package com.bloodbank.backend.repository;

import java.util.List;

import com.bloodbank.backend.entity.Inventory;

public interface InventoryRepository {

    Inventory save(Inventory inventory);

    List<Inventory> findAll();

    void reduceStock(
            String bloodGroup,
            Integer units
    );

}