import { useCallback, useEffect, useState } from "react";
import { ApiError } from "../types/apiError";
import type { Sensor } from "../types/sensor";
import { sensorsService } from "../api/sensorsService";

export function useSensors() {
  const [sensors, setSensors] = useState<Sensor[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<ApiError | undefined>(undefined);

  const fetchSensors = useCallback(async (): Promise<Sensor[] | undefined> => {
      try {
        setLoading(true);
        setError(undefined);
        const response = await sensorsService.getSensors();
        setSensors(response)
      } catch (error) {
        if (error instanceof ApiError) {
          setError(error);
        }
        return undefined
      } finally {
        setLoading(false)
      }
    },
    []
  );

  const clearError = useCallback(() => {
    setError(undefined);
  }, []);

  useEffect(() => {
    fetchSensors();
  }, [fetchSensors]);

  return { sensors, loading, error, refetch: fetchSensors, clearError };
}
