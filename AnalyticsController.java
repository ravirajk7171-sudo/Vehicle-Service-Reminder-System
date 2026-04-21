package com.vehicleservice.backend.controller;

import com.vehicleservice.backend.payload.response.DashboardMetricsResponse;
import com.vehicleservice.backend.security.services.UserDetailsImpl;
import com.vehicleservice.backend.service.AnalyticsService;
import com.vehicleservice.backend.service.PredictiveMaintenanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {

    @Autowired
    private AnalyticsService analyticsService;

    @Autowired
    private PredictiveMaintenanceService predictiveMaintenanceService;

    private Long getCurrentUserId() {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return userDetails.getId();
    }

    @GetMapping("/dashboard")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<DashboardMetricsResponse> getDashboardData() {
        Long userId = getCurrentUserId();
        
        // Trigger predictive maintenance check on dashboard load
        predictiveMaintenanceService.runMaintenanceCheckForUser(userId);
        
        DashboardMetricsResponse metrics = analyticsService.getDashboardMetrics(userId);
        return ResponseEntity.ok(metrics);
    }
}
