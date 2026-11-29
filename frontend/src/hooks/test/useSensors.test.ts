import { renderHook, waitFor, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useSensors } from '../useSensors';
import { sensorsService } from '../../api/sensorsService';
import { ApiError } from '../../types/apiError';

vi.mock('../../api/sensorsService', () => ({
  sensorsService: {
    getSensors: vi.fn(),
  },
}));

describe('useSensors', () => {
  const mockSensors = [
    { id: '7a503146-8b86-4f07-8fbd-72c877c34384', name: 'Temperature Sensor 1', type: 'TEMPERATURE' },
    { id: '67945a41-4638-4c67-909b-60bbb4af5586', name: 'Humidity Sensor 1', type: 'HUMIDITY' },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('fetches sensors on mount and updates state', async () => {
    vi.mocked(sensorsService.getSensors).mockResolvedValueOnce(mockSensors);

    const { result } = renderHook(() => useSensors());

    expect(result.current.loading).toBe(true);
    expect(result.current.sensors).toEqual([]);

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.sensors).toEqual(mockSensors);
    expect(result.current.error).toBeUndefined();
    expect(sensorsService.getSensors).toHaveBeenCalledTimes(1);
  });

  it('sets error state when getSensors throws an ApiError', async () => {
    const apiError = new ApiError('Failed to fetch sensors', {});
    vi.mocked(sensorsService.getSensors).mockRejectedValueOnce(apiError);

    const { result } = renderHook(() => useSensors());

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toBe(apiError);
    expect(result.current.sensors).toEqual([]);
    expect(sensorsService.getSensors).toHaveBeenCalledTimes(1);
  });

  it('clears error when clearError is called', async () => {
    const apiError = new ApiError('Failed to fetch', {});
    vi.mocked(sensorsService.getSensors).mockRejectedValueOnce(apiError);

    const { result } = renderHook(() => useSensors());
    await waitFor(() => expect(result.current.error).toBe(apiError));

    act(() => {
      result.current.clearError();
    });

    expect(result.current.error).toBeUndefined();
    expect(sensorsService.getSensors).toHaveBeenCalledTimes(1);
  });

  it('refetches sensors when refetch is called', async () => {
    vi.mocked(sensorsService.getSensors)
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce(mockSensors);

    const { result } = renderHook(() => useSensors());
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.sensors).toEqual([]);

    await act(async () => {
      await result.current.refetch();
    });

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.sensors).toEqual(mockSensors);
    expect(sensorsService.getSensors).toHaveBeenCalledTimes(2);
  });
});
