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
import { TOAST_TYPE } from './constants/constants';

const testCases = [
  {
    buttonName: 'info-button',
    type: TOAST_TYPE.INFO,
    message: 'This is an info toast',
  },
  {
    buttonName: 'success-button',
    type: TOAST_TYPE.SUCCESS,
    message: 'This is success toast',
  },
  {
    buttonName: 'error-button',
    type: TOAST_TYPE.ERROR,
    message: 'This is error toast',
  },
];

describe('App', () => {
  it('renders the App component with 3 buttons', () => {
    render(<App />);
    expect(screen.getByTestId('toaster-container')).toBeInTheDocument();
    testCases.forEach(({ buttonName }) => {
      expect(
        screen.getByRole('button', { name: buttonName }),
      ).toBeInTheDocument();
    });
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
    testCases.forEach(({ buttonName, type, message }) => {
      const button = screen.getByRole('button', { name: buttonName });
      fireEvent.click(button);
      expect(mockAddToast).toHaveBeenCalledWith(type, message);
    });
  });
});
