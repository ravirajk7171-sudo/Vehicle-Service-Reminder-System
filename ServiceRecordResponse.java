package com.vehicleservice.backend.payload.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ServiceRecordResponse {
    private Long id;
    private Long vehicleId;
    private String serviceType;
    private Double cost;
    private LocalDate serviceDate;
    private String description;
    private Integer mileageAtService;
    private LocalDateTime createdAt;
}
