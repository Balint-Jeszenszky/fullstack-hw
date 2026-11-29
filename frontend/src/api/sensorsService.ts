import type { Sensor } from "../types/sensor";
// import { apiClient } from "./client";
// import { API_ROUTES } from "./endpoints";
import { toApiError } from "./errors";

export const sensorsService = {
  getSensors: async (): Promise<Sensor[]> => {
    try {
      // API not implemented
      // const response = await apiClient.get<Sensor[]>(API_ROUTES.sensor);
      // return response.data;

      //returning mock data and simulate loading
      await new Promise(r => setTimeout(r, 300));
      return [
        {
          id: '7a503146-8b86-4f07-8fbd-72c877c34384',
          name: 'Sensor 1',
          type: 'TEMPERATURE'
        },
        {
          id: '67945a41-4638-4c67-909b-60bbb4af5586',
          name: 'Sensor 2',
          type: 'HUMIDITY'
        }
      ];
    } catch (error) {
      throw toApiError(error);
    }
  }
};
