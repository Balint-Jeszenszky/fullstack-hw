package com.aldisued.iot.monitoring.controller.exception;

public record ErrorResponse(
    String code,
    String description
) {
}
