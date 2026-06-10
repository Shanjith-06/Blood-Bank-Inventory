package com.bloodbank.backend.util;

import com.fasterxml.jackson.databind.ObjectMapper;

import java.io.File;

public class JsonStorageUtil {

    private static final ObjectMapper mapper =
            new ObjectMapper();

    public static void write(
            String path,
            Object data
    ) {

        try {

            mapper.writerWithDefaultPrettyPrinter()
                    .writeValue(
                            new File(path),
                            data
                    );

        } catch (Exception e) {

            e.printStackTrace();

        }

    }

}