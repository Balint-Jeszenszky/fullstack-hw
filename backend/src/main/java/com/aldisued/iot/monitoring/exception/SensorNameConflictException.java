package com.aldisued.iot.monitoring.exception;

public class SensorNameConflictException extends IotApplicationException {
    public SensorNameConflictException() {
        super(IotApplicationExceptionType.SENSOR_NAME_ALREADY_EXISTS);
    }
}
