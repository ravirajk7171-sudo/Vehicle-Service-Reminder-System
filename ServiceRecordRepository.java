package com.vehicleservice.backend.repository;

import com.vehicleservice.backend.model.ServiceRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ServiceRecordRepository extends JpaRepository<ServiceRecord, Long> {
    List<ServiceRecord> findByVehicleIdOrderByServiceDateDesc(Long vehicleId);
    Optional<ServiceRecord> findByIdAndVehicleId(Long id, Long vehicleId);
}
