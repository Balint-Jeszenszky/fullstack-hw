import type { Alert } from "../types/alert";
// import { apiClient } from "./client";
// import { API_ROUTES } from "./endpoints";
import { toApiError } from "./errors";

export const alertsService = {
  getAlerts: async (): Promise<Alert[]> => {
    try {
      // API not implemented
      // const response = await apiClient.get<Alert[]>(API_ROUTES.alerts);
      // return response.data;

      //returning mock data and simulate loading
      await new Promise(r => setTimeout(r, 300));
      return [
        {
          sensorId: '7a503146-8b86-4f07-8fbd-72c877c34384',
          message: 'Value is out of range',
          timestamp: new Date().toDateString(),
        },
      ];
    } catch (error) {
      throw toApiError(error);
    }
  }
};
