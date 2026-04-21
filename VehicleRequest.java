package com.vehicleservice.backend.payload.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class VehicleRequest {
    @NotBlank
    private String name;

    @NotBlank
    private String model;

    @NotBlank
    private String fuelType;

    @NotBlank
    private String regNumber;

    @NotNull
    private Integer currentMileage;

    private String imageUrl;
}
