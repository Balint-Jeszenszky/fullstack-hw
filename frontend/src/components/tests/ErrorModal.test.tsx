import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ErrorModal } from '../ErrorModal';

describe('ErrorModal', () => {
  const mockOnClose = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('does not render modal content when show is false', () => {
    render(<ErrorModal show={false} onClose={mockOnClose} />);
    expect(screen.queryByText('Something went wrong')).not.toBeInTheDocument();
  });

  it('renders with default values', () => {
    render(<ErrorModal show={true} onClose={mockOnClose} />);

    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
    expect(screen.getByText('Unknown error')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ok' })).toBeInTheDocument();
    expect(screen.queryByText("Error code:")).not.toBeInTheDocument();
  });

  it('renders custom values', () => {
    render(
      <ErrorModal
        show={true}
        title="Custom title"
        message="Custom message"
        code="E0001"
        closeText="Retry"
        onClose={mockOnClose}
      />
    );

    expect(screen.getByText('Custom title')).toBeInTheDocument();
    expect(screen.getByText('Custom message')).toBeInTheDocument();
    expect(screen.getByText('Error code: E0001')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument();
  });

  it('calls onClose when button clicked', () => {
    render(<ErrorModal show={true} closeText="Retry" onClose={mockOnClose} />);

    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });
});
