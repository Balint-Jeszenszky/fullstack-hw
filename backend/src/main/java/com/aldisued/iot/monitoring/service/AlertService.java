package com.aldisued.iot.monitoring.service;

import com.aldisued.iot.monitoring.dto.AlertDto;
import com.aldisued.iot.monitoring.entity.Alert;
import com.aldisued.iot.monitoring.entity.Sensor;
import com.aldisued.iot.monitoring.exception.AlertNotFoundException;
import com.aldisued.iot.monitoring.exception.SensorNotFoundException;
import com.aldisued.iot.monitoring.repository.AlertRepository;
import com.aldisued.iot.monitoring.repository.SensorRepository;
import java.util.UUID;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
public class AlertService {

  private final AlertRepository alertRepository;
  private final SensorRepository sensorRepository;
  private final KafkaTemplate<String, AlertDto> kafkaTemplate;

  public AlertService(AlertRepository alertRepository, SensorRepository sensorRepository,
      KafkaTemplate<String, AlertDto> kafkaTemplate) {
    this.alertRepository = alertRepository;
    this.sensorRepository = sensorRepository;
    this.kafkaTemplate = kafkaTemplate;
  }

  public Alert saveAlert(AlertDto alertDto) {
    Sensor sensor = sensorRepository.findById(alertDto.sensorId())
            .orElseThrow(SensorNotFoundException::new);

    Alert alert = alertFromDto(alertDto, sensor);
    alertRepository.saveAndFlush(alert);
    kafkaTemplate.send("alerts", alertDto);

    return alert;
  }

  public AlertDto findLastAlertBySensorId(UUID sensorId) {
    Alert alert = alertRepository.findFirstBySensor_IdOrderByTimestampDesc(sensorId).orElseThrow(AlertNotFoundException::new);
    return alertToDto(alert);
  }

  private AlertDto alertToDto(Alert alert) {
    return new AlertDto(
            alert.getSensor().getId(),
            alert.getMessage(),
            alert.getTimestamp()
    );
  }

  private Alert alertFromDto(AlertDto alertDto, Sensor sensor) {
    return new Alert(
            alertDto.message(),
            alertDto.timestamp(),
            sensor
    );
  }
}
