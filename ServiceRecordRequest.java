package com.vehicleservice.backend.payload.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class ServiceRecordRequest {
    @NotNull
    private Long vehicleId;

    @NotBlank
    private String serviceType;

    @NotNull
    private Double cost;

    @NotNull
    private LocalDate serviceDate;

    private String description;

    @NotNull
    private Integer mileageAtService;
}
