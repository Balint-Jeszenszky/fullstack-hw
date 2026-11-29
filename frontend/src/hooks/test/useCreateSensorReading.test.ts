import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useCreateSensorReading } from '../useCreateSensorReading';
import { sensorReadingsService } from '../../api/sensorReadingsService';
import { ApiError } from '../../types/apiError';

vi.mock('../../api/sensorReadingsService', () => ({
  sensorReadingsService: {
    postSensorReading: vi.fn(),
  },
}));

describe('useCreateSensorReading', () => {
  const payload = { sensorId: '7a503146-8b86-4f07-8fbd-72c877c34384', value: 42.5, timestamp: new Date('2026-11-29T00:00:00') };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('creates a sensor reading and returns the created response', async () => {
    vi.mocked(sensorReadingsService.postSensorReading).mockResolvedValueOnce(payload);

    const { result } = renderHook(() => useCreateSensorReading());

    expect(result.current.submitting).toBe(false);
    expect(result.current.error).toBeUndefined();

    let returnedData;
    await act(async () => {
      returnedData = await result.current.createSensorReading(payload);
    });

    expect(sensorReadingsService.postSensorReading).toHaveBeenCalledWith(payload);
    expect(returnedData).toEqual(payload);
    expect(result.current.submitting).toBe(false);
    expect(result.current.error).toBeUndefined();
    expect(sensorReadingsService.postSensorReading).toHaveBeenCalledTimes(1);
  });

  it('sets error state when postSensorReading throws an ApiError', async () => {
    const apiError = new ApiError('Invalid reading value', {});
    vi.mocked(sensorReadingsService.postSensorReading).mockRejectedValueOnce(apiError);

    const { result } = renderHook(() => useCreateSensorReading());

    let returnedData;
    await act(async () => {
      returnedData = await result.current.createSensorReading(payload);
    });

    expect(returnedData).toBeUndefined();
    expect(result.current.error).toBe(apiError);
    expect(result.current.submitting).toBe(false);
    expect(sensorReadingsService.postSensorReading).toHaveBeenCalledTimes(1);
  });

  it('clears error when clearError is called', async () => {
    const apiError = new ApiError('Invalid reading value', {});
    vi.mocked(sensorReadingsService.postSensorReading).mockRejectedValueOnce(apiError);

    const { result } = renderHook(() => useCreateSensorReading());

    await act(async () => {
      await result.current.createSensorReading(payload);
    });

    expect(result.current.error).toBe(apiError);

    act(() => {
      result.current.clearError();
    });

    expect(result.current.error).toBeUndefined();
  });
});
