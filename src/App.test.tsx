import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { describe, expect, it, vi, type MockedFunction } from 'vitest';

vi.mock('./hooks/useToastManager', () => {
  return {
    useToastManager: vi.fn(() => ({
      toasts: [],
      addToast: vi.fn(),
      removeToast: vi.fn(),
    })),
  };
});

import { useToastManager } from './hooks/useToastManager';

describe('App', () => {
  it('renders the App component with 3 buttons', () => {
    render(<App />);
    expect(screen.getByTestId('toaster-container')).toBeInTheDocument();
    const infoButton = screen.getByRole('button', { name: 'info-button' });
    expect(infoButton).toBeInTheDocument();
    const successButton = screen.getByRole('button', {
      name: 'success-button',
    });
    expect(successButton).toBeInTheDocument();
    const errorButton = screen.getByRole('button', { name: 'error-button' });
    expect(errorButton).toBeInTheDocument();
  });

  it('clicking on each button should call the addToast method and show toast notification', () => {
    const mockAddToast = vi.fn();
    const mockedUseToastManager = useToastManager as MockedFunction<
      typeof useToastManager
    >;
    mockedUseToastManager.mockReturnValue({
      toasts: [],
      addToast: mockAddToast,
      removeToast: vi.fn(),
    });

    render(<App />);
    expect(screen.getByTestId('toaster-container')).toBeInTheDocument();
    const infoButton = screen.getByRole('button', { name: 'info-button' });
    fireEvent.click(infoButton);
    expect(mockAddToast).toHaveBeenCalledWith('info', 'This is an info toast');
    const successButton = screen.getByRole('button', {
      name: 'success-button',
    });
    fireEvent.click(successButton);
    expect(mockAddToast).toHaveBeenCalledWith(
      'success',
      'This is success toast',
    );
    const errorButton = screen.getByRole('button', { name: 'error-button' });
    fireEvent.click(errorButton);
    expect(mockAddToast).toHaveBeenCalledWith('error', 'This is error toast');
  });
});
