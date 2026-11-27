package com.aldisued.iot.monitoring.controller.exception;

import com.aldisued.iot.monitoring.exception.IotApplicationException;
import com.aldisued.iot.monitoring.exception.IotApplicationExceptionType;
import com.aldisued.iot.monitoring.exception.SensorNameConflictException;
import com.aldisued.iot.monitoring.exception.SensorNameNotSetException;
import com.aldisued.iot.monitoring.exception.SensorNotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

@ControllerAdvice
public class CommonExceptionHandler {

    @ExceptionHandler({SensorNotFoundException.class, SensorNameNotSetException.class})
    public ResponseEntity<ErrorResponse> handleBadRequest(IotApplicationException ex) {
        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(responseFromType(ex.getType()));
    }

    @ExceptionHandler({SensorNameConflictException.class})
    public ResponseEntity<ErrorResponse> handleConflict(IotApplicationException ex) {
        return ResponseEntity
                .status(HttpStatus.CONFLICT)
                .body(responseFromType(ex.getType()));
    }

    @ExceptionHandler
    public ResponseEntity<ErrorResponse> handleNotFoundException(IotApplicationException ex) {
        return ResponseEntity
                .status(HttpStatus.NOT_FOUND)
                .body(responseFromType(ex.getType()));
    }

    private ErrorResponse responseFromType(IotApplicationExceptionType type) {
        return new ErrorResponse(type.getCode(), type.getDescription());
    }
}
