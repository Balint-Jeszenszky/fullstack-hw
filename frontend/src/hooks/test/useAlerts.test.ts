import { renderHook, waitFor, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useAlerts } from '../useAlerts';
import { alertsService } from '../../api/alertsService';
import { ApiError } from '../../types/apiError';

vi.mock('../../api/alertsService', () => ({
  alertsService: {
    getAlerts: vi.fn(),
  },
}));

describe('useAlerts', () => {
  const mockAlerts = [
    { sensorId: '7a503146-8b86-4f07-8fbd-72c877c34384', message: 'Temperature out ofrange1', timestamp: '2026-11-29T00:00:00' },
    { sensorId: '67945a41-4638-4c67-909b-60bbb4af5586', message: 'Humidity out pf range', timestamp: '2026-11-29T00:01:00' },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('fetches alerts on mount and updates state', async () => {
    vi.mocked(alertsService.getAlerts).mockResolvedValueOnce(mockAlerts);

    const { result } = renderHook(() => useAlerts());

    expect(result.current.loading).toBe(true);
    expect(result.current.alerts).toEqual([]);

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.alerts).toEqual(mockAlerts);
    expect(result.current.error).toBeUndefined();
    expect(alertsService.getAlerts).toHaveBeenCalledTimes(1);
  });

  it('sets error state when getAlerts throws an ApiError', async () => {
    const apiError = new ApiError('Failed to fetch alerts', {});
    vi.mocked(alertsService.getAlerts).mockRejectedValueOnce(apiError);

    const { result } = renderHook(() => useAlerts());

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toBe(apiError);
    expect(result.current.alerts).toEqual([]);
    expect(alertsService.getAlerts).toHaveBeenCalledTimes(1);
  });

  it('clears error when clearError is called', async () => {
    const apiError = new ApiError('Failed to fetch', {});
    vi.mocked(alertsService.getAlerts).mockRejectedValueOnce(apiError);

    const { result } = renderHook(() => useAlerts());
    await waitFor(() => expect(result.current.error).toBe(apiError));

    act(() => {
      result.current.clearError();
    });

    expect(result.current.error).toBeUndefined();
    expect(alertsService.getAlerts).toHaveBeenCalledTimes(1);
  });

  it('refetches alerts when refetch is called', async () => {
    vi.mocked(alertsService.getAlerts)
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce(mockAlerts);

    const { result } = renderHook(() => useAlerts());
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.alerts).toEqual([]);

    await act(async () => {
      await result.current.refetch();
    });

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.alerts).toEqual(mockAlerts);
    expect(alertsService.getAlerts).toHaveBeenCalledTimes(2);
  });
});
