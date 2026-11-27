package com.aldisued.iot.monitoring.exception;

public abstract class IotApplicationException extends RuntimeException {
    private final IotApplicationExceptionType type;

    public IotApplicationException(IotApplicationExceptionType type) {
        this.type = type;
    }

    public IotApplicationExceptionType getType() {
        return type;
    }
}
