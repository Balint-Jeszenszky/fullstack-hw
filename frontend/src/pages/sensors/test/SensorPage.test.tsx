import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import SensorPage from '../SensorPage';
import { useSensors } from '../../../hooks/useSensors';
import { useNavigate } from 'react-router-dom';
import { ApiError } from '../../../types/apiError';
import type { ErrorModalProps } from '../../../components/ErrorModal';

vi.mock('../../../hooks/useSensors');
vi.mock('react-router-dom', () => ({
  useNavigate: vi.fn(),
}));
vi.mock('../../../components/ErrorModal', () => ({
  ErrorModal: ({ show, message, code }: ErrorModalProps) =>
    show ? (
      <div data-testid="error-modal">
        <span>{message}</span>
        <span>{code}</span>
      </div>
    ) : null,
}));

describe('SensorPage', () => {
  const mockSensors = [
    { id: '7a503146-8b86-4f07-8fbd-72c877c34384', name: 'Temperature Sensor 1', type: 'TEMPERATURE' },
    { id: '67945a41-4638-4c67-909b-60bbb4af5586', name: 'Humidity Sensor 1', type: 'HUMIDITY' },
  ];
  const mockNavigate = vi.fn();
  const mockRefetch = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useNavigate).mockReturnValue(mockNavigate);
  });

  it('displays loading spinner while loading sensors', () => {
    vi.mocked(useSensors).mockReturnValue({
      sensors: [],
      loading: true,
      error: undefined,
      refetch: mockRefetch,
      clearError: vi.fn(),
    });

    render(<SensorPage />);

    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByText('Loading…')).toBeInTheDocument();
  });

  it('renders sensor table', () => {
    vi.mocked(useSensors).mockReturnValue({
      sensors: mockSensors,
      loading: false,
      error: undefined,
      refetch: mockRefetch,
      clearError: vi.fn(),
    });

    render(<SensorPage />);

    expect(screen.getByText(mockSensors[0].name)).toBeInTheDocument();
    expect(screen.getByText(mockSensors[0].type)).toBeInTheDocument();
    expect(screen.getByText(mockSensors[1].name)).toBeInTheDocument();
    expect(screen.getByText(mockSensors[1].type)).toBeInTheDocument();
  });

  it('navigates when the sensor is clicked', () => {
    vi.mocked(useSensors).mockReturnValue({
      sensors: mockSensors,
      loading: false,
      error: undefined,
      refetch: mockRefetch,
      clearError: vi.fn(),
    });

    render(<SensorPage />);

    fireEvent.click(screen.getByText(mockSensors[0].name));
    expect(mockNavigate).toHaveBeenCalledWith(`./${mockSensors[0].id}`);
  });

  it('renders ErrorModal on error', () => {
    const errorCode = 'E0001';
    const errorDescription = 'Something went wrong';
    const error = new ApiError(errorDescription, { code: errorCode, description: errorDescription });
    vi.mocked(useSensors).mockReturnValue({
      sensors: [],
      loading: false,
      error,
      refetch: mockRefetch,
      clearError: vi.fn(),
    });

    render(<SensorPage />);

    expect(screen.getByTestId('error-modal')).toBeInTheDocument();
    expect(screen.getByText(errorCode)).toBeInTheDocument();
    expect(screen.getByText(errorDescription)).toBeInTheDocument();
  });
});
