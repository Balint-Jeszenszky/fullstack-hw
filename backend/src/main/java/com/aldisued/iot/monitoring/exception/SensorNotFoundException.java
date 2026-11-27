package com.aldisued.iot.monitoring.exception;

public class SensorNotFoundException extends IotApplicationException {
    public SensorNotFoundException() {
        super(IotApplicationExceptionType.SENSOR_NOT_FOUND);
    }
}
