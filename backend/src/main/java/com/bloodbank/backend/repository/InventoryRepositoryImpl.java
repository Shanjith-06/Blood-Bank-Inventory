package com.bloodbank.backend.repository;

import com.bloodbank.backend.entity.Inventory;
import com.bloodbank.backend.util.JsonStorageUtil;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Repository;

import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Repository
public class InventoryRepositoryImpl implements InventoryRepository {

    private static final String FILE_PATH =
            "database/inventory.json";

    private final ObjectMapper mapper =
            new ObjectMapper();

    @Override
    public Inventory save(Inventory inventory) {
        List<Inventory> inventories = findAll();

        inventory.setId(System.currentTimeMillis());
        inventories.add(inventory);

        JsonStorageUtil.write(FILE_PATH, inventories);

        return inventory;
    }

    @Override
    public void reduceStock(String bloodGroup, Integer units) {
        List<Inventory> inventories = findAll();

        for (Inventory inventory : inventories) {
            if (inventory.getBloodGroup().equalsIgnoreCase(bloodGroup)) {
                int available = inventory.getUnitsAvailable();

                if (available >= units) {
                    inventory.setUnitsAvailable(available - units);
                } else {
                    throw new RuntimeException("Not enough blood units available.");
                }

                break;
            }
        }

        JsonStorageUtil.write(FILE_PATH, inventories);
    }

    @Override
    public List<Inventory> findAll() {
        try {
            File file = new File(FILE_PATH);

            if (!file.exists()) {
                return new ArrayList<>();
            }

            return mapper.readValue(
                    file,
                    new TypeReference<List<Inventory>>() {}
            );

        } catch (IOException | IllegalArgumentException e) {
            return new ArrayList<>();
        }
    }
}