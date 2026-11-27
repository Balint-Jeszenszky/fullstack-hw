package com.aldisued.iot.monitoring.service;

import com.aldisued.iot.monitoring.dto.SensorDto;
import com.aldisued.iot.monitoring.entity.Sensor;
import com.aldisued.iot.monitoring.exception.SensorNameConflictException;
import com.aldisued.iot.monitoring.exception.SensorNameNotSetException;
import com.aldisued.iot.monitoring.repository.SensorRepository;
import org.springframework.stereotype.Service;

@Service
public class SensorService {

  private final SensorRepository sensorRepository;

  public SensorService(SensorRepository sensorRepository) {
    this.sensorRepository = sensorRepository;
  }

  public Sensor saveSensor(SensorDto sensor) {
    if (sensor.name() == null || sensor.name().isEmpty()) {
      throw new SensorNameNotSetException();
    }

    if (sensorRepository.existsByName(sensor.name())) {
      throw new SensorNameConflictException();
    }

    return sensorRepository.save(new Sensor(
        sensor.name(),
        sensor.type()
    ));
  }
}
