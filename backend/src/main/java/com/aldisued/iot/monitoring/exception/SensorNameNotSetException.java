package com.aldisued.iot.monitoring.exception;

public class SensorNameNotSetException extends IotApplicationException {
    public SensorNameNotSetException() {
        super(IotApplicationExceptionType.SENSOR_NAME_NOT_SET);
    }
}
