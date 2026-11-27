package com.aldisued.iot.monitoring.exception;

public class AlertNotFoundException extends IotApplicationException {
    public AlertNotFoundException() {
        super(IotApplicationExceptionType.ALERT_NOT_FOUND);
    }
}
