import { useCallback, useEffect, useState } from "react";
import { ApiError } from "../types/apiError";
import type { Alert } from "../types/alert";
import { alertsService } from "../api/alertsService";

export function useAlerts() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<ApiError | undefined>(undefined);

  const fetchAlerts = useCallback(async (): Promise<Alert[] | undefined> => {
      try {
        setLoading(true);
        setError(undefined);
        const response = await alertsService.getAlerts();
        setAlerts(response)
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
    fetchAlerts();
  }, [fetchAlerts]);

  return { alerts, loading, error, refetch: fetchAlerts, clearError };
}
