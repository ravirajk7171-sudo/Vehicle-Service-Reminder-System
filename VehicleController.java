package com.vehicleservice.backend.controller;

import com.vehicleservice.backend.payload.request.VehicleRequest;
import com.vehicleservice.backend.payload.response.MessageResponse;
import com.vehicleservice.backend.payload.response.VehicleResponse;
import com.vehicleservice.backend.security.services.UserDetailsImpl;
import com.vehicleservice.backend.service.VehicleService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/vehicles")
public class VehicleController {

    @Autowired
    private VehicleService vehicleService;

    private Long getCurrentUserId() {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return userDetails.getId();
    }

    @PostMapping
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<?> addVehicle(@Valid @RequestBody VehicleRequest vehicleRequest) {
        try {
            VehicleResponse response = vehicleService.addVehicle(getCurrentUserId(), vehicleRequest);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new MessageResponse(e.getMessage()));
        }
    }

    @GetMapping
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<List<VehicleResponse>> getAllVehicles() {
        List<VehicleResponse> vehicles = vehicleService.getUserVehicles(getCurrentUserId());
        return ResponseEntity.ok(vehicles);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<?> getVehicleById(@PathVariable("id") Long id) {
        try {
            VehicleResponse response = vehicleService.getVehicleById(id, getCurrentUserId());
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new MessageResponse(e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<?> updateVehicle(@PathVariable("id") Long id, @Valid @RequestBody VehicleRequest vehicleRequest) {
        try {
            VehicleResponse response = vehicleService.updateVehicle(id, getCurrentUserId(), vehicleRequest);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new MessageResponse(e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<?> deleteVehicle(@PathVariable("id") Long id) {
        try {
            vehicleService.deleteVehicle(id, getCurrentUserId());
            return ResponseEntity.ok(new MessageResponse("Vehicle deleted successfully!"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new MessageResponse(e.getMessage()));
        }
    }
}
