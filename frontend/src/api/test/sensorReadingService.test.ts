import { describe, it, expect, vi, beforeEach } from 'vitest';
import { apiClient } from '../client';
import { ApiError } from '../../types/apiError';
import { API_ROUTES } from '../endpoints';
import { toApiError } from '../errors';
import { sensorReadingsService } from '../sensorReadingsService';

vi.mock('../client', () => ({
  apiClient: {
    post: vi.fn(),
  },
}));

vi.mock('../errors', () => ({
  toApiError: vi.fn(),
}));

describe('sensorReadingsService', () => {
  const reading = { sensorId: '7a503146-8b86-4f07-8fbd-72c877c34384', value: 42.5, timestamp: new Date('2026-11-29T00:00:00') };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('posts sensor reading returns response data', async () => {
    vi.mocked(apiClient.post).mockResolvedValueOnce({ data: reading });

    const result = await sensorReadingsService.postSensorReading(reading);

    expect(apiClient.post).toHaveBeenCalledWith(API_ROUTES.sensorReadings, reading);
    expect(result).toEqual(reading);
    expect(apiClient.post).toHaveBeenCalledTimes(1);
  });

  it('failed post uses toApiError to transform the error', async () => {
    const rawError = new Error('Something wnt wrong');
    const mappedError = new ApiError('Custom error', {});

    vi.mocked(apiClient.post).mockRejectedValueOnce(rawError);
    vi.mocked(toApiError).mockReturnValueOnce(mappedError);

    await expect(sensorReadingsService.postSensorReading(reading)).rejects.toThrow(mappedError);
    expect(toApiError).toHaveBeenCalledWith(rawError);
    expect(toApiError).toHaveBeenCalledTimes(1);
  });
});
