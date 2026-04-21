package com.vehicleservice.backend.service;

import com.vehicleservice.backend.model.Notification;
import com.vehicleservice.backend.model.ServiceRecord;
import com.vehicleservice.backend.model.Vehicle;
import com.vehicleservice.backend.repository.NotificationRepository;
import com.vehicleservice.backend.repository.ServiceRecordRepository;
import com.vehicleservice.backend.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;

@Service
public class PredictiveMaintenanceService {

    @Autowired
    private VehicleRepository vehicleRepository;

    @Autowired
    private ServiceRecordRepository serviceRecordRepository;

    @Autowired
    private NotificationRepository notificationRepository;

    // A simple heuristic rule:
    // If we have at least 2 service records, we calculate average mileage per day and average days between services.
    // If not, we use default thresholds: oil change every 5000 miles or 6 months.

    public void runMaintenanceCheckForUser(Long userId) {
        List<Vehicle> vehicles = vehicleRepository.findByUserId(userId);
        
        for (Vehicle vehicle : vehicles) {
            checkAndGenerateAlerts(vehicle);
        }
    }

    private void checkAndGenerateAlerts(Vehicle vehicle) {
        List<ServiceRecord> records = serviceRecordRepository.findByVehicleIdOrderByServiceDateDesc(vehicle.getId());
        
        if (records.isEmpty()) {
            // No records, just check basic mileage warning if mileage is high
            if (vehicle.getCurrentMileage() > 5000) {
                createNotification(vehicle, "Your vehicle " + vehicle.getName() + " has reached " + vehicle.getCurrentMileage() + " miles. It might be time for its first service.", "warning");
            }
            return;
        }

        ServiceRecord lastService = records.get(0);
        
        // Default Thresholds
        int mileageThreshold = 5000;
        int daysThreshold = 180; // 6 months

        // AI-based recommendation logic (Heuristic based on user patterns)
        if (records.size() >= 2) {
            ServiceRecord firstService = records.get(records.size() - 1);
            long totalDays = ChronoUnit.DAYS.between(firstService.getServiceDate(), lastService.getServiceDate());
            int totalMileageDiff = lastService.getMileageAtService() - firstService.getMileageAtService();
            
            if (totalDays > 0 && totalMileageDiff > 0) {
                double avgMileagePerDay = (double) totalMileageDiff / totalDays;
                // If they drive a lot, we might shorten the days threshold based on mileage
                // Calculate when they will hit next 5000 miles
                int milesSinceLastService = vehicle.getCurrentMileage() - lastService.getMileageAtService();
                int milesRemaining = mileageThreshold - milesSinceLastService;
                
                if (milesRemaining < 500) {
                     createNotification(vehicle, "Critical: " + vehicle.getName() + " is approaching its service mileage limit. " + milesRemaining + " miles left.", "critical");
                     return;
                } else if (milesRemaining < 1000) {
                     createNotification(vehicle, "Warning: " + vehicle.getName() + " will need a service soon. " + milesRemaining + " miles left.", "warning");
                }
            }
        }

        // Basic check based on last service
        long daysSinceLastService = ChronoUnit.DAYS.between(lastService.getServiceDate(), LocalDate.now());
        int milesSinceLastService = vehicle.getCurrentMileage() - lastService.getMileageAtService();

        if (milesSinceLastService >= mileageThreshold || daysSinceLastService >= daysThreshold) {
            createNotification(vehicle, "Critical: " + vehicle.getName() + " is due for service. Last service was " + daysSinceLastService + " days ago.", "critical");
        } else if (milesSinceLastService >= (mileageThreshold - 500) || daysSinceLastService >= (daysThreshold - 15)) {
            createNotification(vehicle, "Warning: " + vehicle.getName() + " is due for service soon.", "warning");
        }
    }

    private void createNotification(Vehicle vehicle, String message, String type) {
        // Simple check to avoid spamming the exact same message
        List<Notification> existing = notificationRepository.findByUserIdOrderByCreatedAtDesc(vehicle.getUser().getId());
        boolean recentlyAlerted = existing.stream().anyMatch(n -> n.getMessage().equals(message) && n.getIsRead() == false);
        
        if (!recentlyAlerted) {
            Notification notification = new Notification();
            notification.setUser(vehicle.getUser());
            notification.setMessage(message);
            notification.setType(type);
            notificationRepository.save(notification);
        }
    }
}
