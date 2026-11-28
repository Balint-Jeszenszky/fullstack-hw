import axios from "axios";
import { ApiError, type BackendErrorBody } from "../types/apiError";

export const ERROR_CODE_MESSAGES: Record<string, string> = {
  NETWORK_ERROR: 'Unable to reach the server. Check your network connection.',
  UNKNOWN_ERROR: 'An unexpected error occurred. Please try again.',
  E0001: 'Sensor not found',
  E0002: 'Sensor name not set',
  E0003: 'Sensor name already exists',
  E0004: 'Alert  not found',
} as const;

export const toApiError = (error: unknown): ApiError => {
  if (axios.isAxiosError<BackendErrorBody>(error)) {
    const status = error.response?.status;
    const code = error.response?.data?.code;
    const description = error.response?.data?.description;

    if (!error.response) {
      return new ApiError(ERROR_CODE_MESSAGES.NETWORK_ERROR, {
        code: 'NETWORK_ERROR',
      });
    }

    return new ApiError(description ?? 'Othrt error', {
      status,
      code,
      description: code ? ERROR_CODE_MESSAGES[code] : ERROR_CODE_MESSAGES.UNKNOWN_ERROR,
    });
  }

  return new ApiError(ERROR_CODE_MESSAGES.UNKNOWN_ERROR, {
    code: 'UNKNOWN_ERROR',
  });
}
