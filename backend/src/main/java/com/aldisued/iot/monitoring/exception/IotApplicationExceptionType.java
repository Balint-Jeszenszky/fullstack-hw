package com.aldisued.iot.monitoring.exception;

public enum IotApplicationExceptionType {
    SENSOR_NOT_FOUND("E0001", "Sensor not found");

    private final String code;
    private final String description;

    IotApplicationExceptionType(String code, String description) {
        this.code = code;
        this.description = description;
    }

    public String getCode() {
        return code;
    }

    public String getDescription() {
        return description;
    }
}
