package com.vehicleservice.backend.service;

import com.vehicleservice.backend.model.ServiceRecord;
import com.vehicleservice.backend.model.Vehicle;
import com.vehicleservice.backend.payload.request.ServiceRecordRequest;
import com.vehicleservice.backend.payload.response.ServiceRecordResponse;
import com.vehicleservice.backend.repository.ServiceRecordRepository;
import com.vehicleservice.backend.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ServiceRecordService {

    @Autowired
    private ServiceRecordRepository serviceRecordRepository;

    @Autowired
    private VehicleRepository vehicleRepository;

    public ServiceRecordResponse addServiceRecord(Long userId, ServiceRecordRequest request) {
        Vehicle vehicle = vehicleRepository.findByIdAndUserId(request.getVehicleId(), userId)
                .orElseThrow(() -> new RuntimeException("Error: Vehicle not found or access denied."));

        ServiceRecord record = new ServiceRecord();
        record.setVehicle(vehicle);
        record.setServiceType(request.getServiceType());
        record.setCost(request.getCost());
        record.setServiceDate(request.getServiceDate());
        record.setDescription(request.getDescription());
        record.setMileageAtService(request.getMileageAtService());

        ServiceRecord savedRecord = serviceRecordRepository.save(record);

        // Update vehicle's current mileage if the service mileage is higher
        if (request.getMileageAtService() > vehicle.getCurrentMileage()) {
            vehicle.setCurrentMileage(request.getMileageAtService());
            vehicleRepository.save(vehicle);
        }

        return mapToResponse(savedRecord);
    }

    public List<ServiceRecordResponse> getServiceRecordsByVehicle(Long vehicleId, Long userId) {
        // Verify ownership
        vehicleRepository.findByIdAndUserId(vehicleId, userId)
                .orElseThrow(() -> new RuntimeException("Error: Vehicle not found or access denied."));

        List<ServiceRecord> records = serviceRecordRepository.findByVehicleIdOrderByServiceDateDesc(vehicleId);
        return records.stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    public ServiceRecordResponse getServiceRecordById(Long recordId, Long userId) {
        ServiceRecord record = serviceRecordRepository.findById(recordId)
                .orElseThrow(() -> new RuntimeException("Error: Service Record not found."));

        if (!record.getVehicle().getUser().getId().equals(userId)) {
            throw new RuntimeException("Error: Access denied.");
        }

        return mapToResponse(record);
    }

    public ServiceRecordResponse updateServiceRecord(Long recordId, Long userId, ServiceRecordRequest request) {
        ServiceRecord record = serviceRecordRepository.findById(recordId)
                .orElseThrow(() -> new RuntimeException("Error: Service Record not found."));

        if (!record.getVehicle().getUser().getId().equals(userId)) {
            throw new RuntimeException("Error: Access denied.");
        }

        record.setServiceType(request.getServiceType());
        record.setCost(request.getCost());
        record.setServiceDate(request.getServiceDate());
        record.setDescription(request.getDescription());
        record.setMileageAtService(request.getMileageAtService());

        ServiceRecord updatedRecord = serviceRecordRepository.save(record);
        return mapToResponse(updatedRecord);
    }

    public void deleteServiceRecord(Long recordId, Long userId) {
        ServiceRecord record = serviceRecordRepository.findById(recordId)
                .orElseThrow(() -> new RuntimeException("Error: Service Record not found."));

        if (!record.getVehicle().getUser().getId().equals(userId)) {
            throw new RuntimeException("Error: Access denied.");
        }

        serviceRecordRepository.delete(record);
    }

    private ServiceRecordResponse mapToResponse(ServiceRecord record) {
        return new ServiceRecordResponse(
                record.getId(),
                record.getVehicle().getId(),
                record.getServiceType(),
                record.getCost(),
                record.getServiceDate(),
                record.getDescription(),
                record.getMileageAtService(),
                record.getCreatedAt()
        );
    }
}
