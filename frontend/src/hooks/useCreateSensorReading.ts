import { useCallback, useState } from "react";
import { ApiError } from "../types/apiError";
import type { SensorReading } from "../types/sensorReading";
import { sensorReadingsService } from "../api/sensorReadingsService";

export function useCreateSensorReading() {
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<ApiError | undefined>(undefined);

  const createSensorReading = useCallback(
    async (sensorReading: SensorReading): Promise<SensorReading | undefined> =>{
      try {
        setSubmitting(true);
        setError(undefined);
        const response = await sensorReadingsService.postSensorReading(sensorReading);
        return response;
      } catch (error) {
        if (error instanceof ApiError) {
          setError(error);
        }
        return undefined
      } finally {
        setSubmitting(false)
      }
    },
    []
  );

  const clearError = useCallback(() => {
    setError(undefined);
  }, []);

  return { createSensorReading, submitting, error, clearError };
}
