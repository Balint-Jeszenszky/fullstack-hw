package com.aldisued.iot.monitoring.repository;

import com.aldisued.iot.monitoring.entity.SensorReading;
import com.aldisued.iot.monitoring.entity.SensorType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface SensorReadingRepository extends JpaRepository<SensorReading, String> {
    @Query("select avg(r.value) from SensorReading r where r.timestamp between :from and :to and r.sensor.type = :type")
    Optional<Double> findAverageValueBetween(@Param("from") LocalDateTime from, @Param("to") LocalDateTime to, @Param("type") SensorType type);

    @Query("select r.value from SensorReading r where r.timestamp between :from and :to and r.sensor.type = :type order by r.timestamp")
    List<Double> findValuesBetweenTimestampsForSensor(@Param("from") LocalDateTime from, @Param("to") LocalDateTime to, @Param("type") SensorType type);
}
