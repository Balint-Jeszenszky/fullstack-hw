package com.aldisued.iot.monitoring.service;


import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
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
    if (windowSize <= 0) {
      throw new IllegalArgumentException("Window size must be greater than 0");
    }

    if (windowSize > data.size()) {
      throw new IllegalArgumentException("Window size must be less than data size");
    }

    List<Double> movingAverage = new ArrayList<>();
    Deque<Double> movingWindow = new ArrayDeque<>(windowSize);
    double movingAverageSum = 0;

    for (Double value : data) {
      movingWindow.addLast(value);
      movingAverageSum += value;

      if (movingWindow.size() > windowSize) {
        movingAverageSum -= movingWindow.removeFirst();
      }

      if (movingWindow.size() == windowSize) {
        movingAverage.add(movingAverageSum /  windowSize);
      }
    }

    return movingAverage;
  }

}
