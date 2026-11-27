package com.aldisued.iot.monitoring.exception;

public enum IotApplicationExceptionType {
    SENSOR_NOT_FOUND("E0001", "Sensor not found"),
    SENSOR_NAME_NOT_SET("E0002", "Sensor name not set"),
    SENSOR_NAME_ALREADY_EXISTS("E0003", "Sensor name already exists");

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
