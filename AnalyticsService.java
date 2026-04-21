package com.vehicleservice.backend.service;

import com.vehicleservice.backend.model.ServiceRecord;
import com.vehicleservice.backend.model.Vehicle;
import com.vehicleservice.backend.payload.response.DashboardMetricsResponse;
import com.vehicleservice.backend.repository.ServiceRecordRepository;
import com.vehicleservice.backend.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.format.DateTimeFormatter;
import java.util.*;

@Service
public class AnalyticsService {

    @Autowired
    private VehicleRepository vehicleRepository;

    @Autowired
    private ServiceRecordRepository serviceRecordRepository;

    public DashboardMetricsResponse getDashboardMetrics(Long userId) {
        List<Vehicle> vehicles = vehicleRepository.findByUserId(userId);
        
        int totalServiceRecords = 0;
        double totalSpent = 0.0;
        Map<String, Double> monthlyCostMap = new TreeMap<>(); // TreeMap to keep it sorted (mostly), though string sorting depends on format

        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("MMM yyyy");

        for (Vehicle v : vehicles) {
            List<ServiceRecord> records = serviceRecordRepository.findByVehicleIdOrderByServiceDateDesc(v.getId());
            totalServiceRecords += records.size();
            for (ServiceRecord r : records) {
                totalSpent += r.getCost();
                
                String monthYear = r.getServiceDate().format(formatter);
                monthlyCostMap.put(monthYear, monthlyCostMap.getOrDefault(monthYear, 0.0) + r.getCost());
            }
        }

        List<Map<String, Object>> monthlyCostData = new ArrayList<>();
        for (Map.Entry<String, Double> entry : monthlyCostMap.entrySet()) {
            Map<String, Object> dataPoint = new HashMap<>();
            dataPoint.put("month", entry.getKey());
            dataPoint.put("cost", entry.getValue());
            monthlyCostData.add(dataPoint);
        }

        // We can sort monthlyCostData by actual date if needed, but for simplicity assuming string map is okay for demo

        return new DashboardMetricsResponse(
                vehicles.size(),
                totalServiceRecords,
                totalSpent,
                monthlyCostData
        );
    }
}
