package com.aldisued.iot.monitoring.service;


import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class MeasurementCalculatorService {

  public List<Double> filterByAverageDeviation(List<Double> values, Double deviation) {
    if (deviation < 0 ||  deviation > 1) {
      throw new IllegalArgumentException("deviation must be between 0 and 1");
    }

    if (values == null || values.isEmpty()) {
      return List.of();
    }

    double average = values.stream().mapToDouble(Double::doubleValue).average().orElseThrow();
    double minAllowed = average - average * deviation;
    double maxAllowed = average + average * deviation;

    return values.stream().filter(v -> v > minAllowed && v < maxAllowed).toList();
  }

  public List<Double> getMovingAverage(List<Double> data, int windowSize) {
    // TODO: Task 10
    return List.of();
  }

}
