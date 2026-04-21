package com.vehicleservice.backend.service;

import com.vehicleservice.backend.model.User;
import com.vehicleservice.backend.model.Vehicle;
import com.vehicleservice.backend.payload.request.VehicleRequest;
import com.vehicleservice.backend.payload.response.VehicleResponse;
import com.vehicleservice.backend.repository.UserRepository;
import com.vehicleservice.backend.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class VehicleService {

    @Autowired
    private VehicleRepository vehicleRepository;

    @Autowired
    private UserRepository userRepository;

    public VehicleResponse addVehicle(Long userId, VehicleRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Error: User is not found."));

        Vehicle vehicle = new Vehicle();
        vehicle.setUser(user);
        vehicle.setName(request.getName());
        vehicle.setModel(request.getModel());
        vehicle.setFuelType(request.getFuelType());
        vehicle.setRegNumber(request.getRegNumber());
        vehicle.setCurrentMileage(request.getCurrentMileage());
        vehicle.setImageUrl(request.getImageUrl());

        Vehicle savedVehicle = vehicleRepository.save(vehicle);
        return mapToResponse(savedVehicle);
    }

    public List<VehicleResponse> getUserVehicles(Long userId) {
        List<Vehicle> vehicles = vehicleRepository.findByUserId(userId);
        return vehicles.stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    public VehicleResponse getVehicleById(Long vehicleId, Long userId) {
        Vehicle vehicle = vehicleRepository.findByIdAndUserId(vehicleId, userId)
                .orElseThrow(() -> new RuntimeException("Error: Vehicle not found or access denied."));
        return mapToResponse(vehicle);
    }

    public VehicleResponse updateVehicle(Long vehicleId, Long userId, VehicleRequest request) {
        Vehicle vehicle = vehicleRepository.findByIdAndUserId(vehicleId, userId)
                .orElseThrow(() -> new RuntimeException("Error: Vehicle not found or access denied."));

        vehicle.setName(request.getName());
        vehicle.setModel(request.getModel());
        vehicle.setFuelType(request.getFuelType());
        vehicle.setRegNumber(request.getRegNumber());
        vehicle.setCurrentMileage(request.getCurrentMileage());
        vehicle.setImageUrl(request.getImageUrl());

        Vehicle updatedVehicle = vehicleRepository.save(vehicle);
        return mapToResponse(updatedVehicle);
    }

    public void deleteVehicle(Long vehicleId, Long userId) {
        Vehicle vehicle = vehicleRepository.findByIdAndUserId(vehicleId, userId)
                .orElseThrow(() -> new RuntimeException("Error: Vehicle not found or access denied."));
        vehicleRepository.delete(vehicle);
    }

    private VehicleResponse mapToResponse(Vehicle vehicle) {
        return new VehicleResponse(
                vehicle.getId(),
                vehicle.getName(),
                vehicle.getModel(),
                vehicle.getFuelType(),
                vehicle.getRegNumber(),
                vehicle.getCurrentMileage(),
                vehicle.getImageUrl(),
                vehicle.getCreatedAt(),
                vehicle.getUpdatedAt()
        );
    }
}
