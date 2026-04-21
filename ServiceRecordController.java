package com.vehicleservice.backend.controller;

import com.vehicleservice.backend.payload.request.ServiceRecordRequest;
import com.vehicleservice.backend.payload.response.MessageResponse;
import com.vehicleservice.backend.payload.response.ServiceRecordResponse;
import com.vehicleservice.backend.security.services.UserDetailsImpl;
import com.vehicleservice.backend.service.ServiceRecordService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/services")
public class ServiceRecordController {

    @Autowired
    private ServiceRecordService serviceRecordService;

    private Long getCurrentUserId() {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return userDetails.getId();
    }

    @PostMapping
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<?> addServiceRecord(@Valid @RequestBody ServiceRecordRequest request) {
        try {
            ServiceRecordResponse response = serviceRecordService.addServiceRecord(getCurrentUserId(), request);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new MessageResponse(e.getMessage()));
        }
    }

    @GetMapping("/vehicle/{vehicleId}")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<?> getServiceRecordsByVehicle(@PathVariable("vehicleId") Long vehicleId) {
        try {
            List<ServiceRecordResponse> records = serviceRecordService.getServiceRecordsByVehicle(vehicleId, getCurrentUserId());
            return ResponseEntity.ok(records);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new MessageResponse(e.getMessage()));
        }
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<?> getServiceRecordById(@PathVariable("id") Long id) {
        try {
            ServiceRecordResponse response = serviceRecordService.getServiceRecordById(id, getCurrentUserId());
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new MessageResponse(e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<?> updateServiceRecord(@PathVariable("id") Long id, @Valid @RequestBody ServiceRecordRequest request) {
        try {
            ServiceRecordResponse response = serviceRecordService.updateServiceRecord(id, getCurrentUserId(), request);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new MessageResponse(e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<?> deleteServiceRecord(@PathVariable("id") Long id) {
        try {
            serviceRecordService.deleteServiceRecord(id, getCurrentUserId());
            return ResponseEntity.ok(new MessageResponse("Service record deleted successfully!"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new MessageResponse(e.getMessage()));
        }
    }
}
