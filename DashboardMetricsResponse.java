package com.vehicleservice.backend.payload.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DashboardMetricsResponse {
    private int totalVehicles;
    private int totalServiceRecords;
    private double totalSpent;
    private List<Map<String, Object>> monthlyCostData; // For charts
}
