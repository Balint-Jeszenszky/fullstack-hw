import type { SensorReading } from "../types/sensorReading";
import { apiClient } from "./client";
import { API_ROUTES } from "./endpoints";
import { toApiError } from "./errors";

export const sensorReadingsService = {
  postSensorReading: async (sensorReading: SensorReading): Promise<SensorReading> => {
    try {
      const response = await apiClient.post<SensorReading>(API_ROUTES.sensorReadings, sensorReading);
      return response.data;
    } catch (error) {
      throw toApiError(error);
    }
  }
};
