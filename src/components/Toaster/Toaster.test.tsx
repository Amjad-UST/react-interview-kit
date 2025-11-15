import { render, screen } from '@testing-library/react';
import './Toaster';
import { describe, expect, it } from 'vitest';
import Toaster from './Toaster';
import type { ToastItem } from '../../types/toast';

describe('Toaster component tests', () => {
  it('renders the Toaster componenet initially with toasts as []', () => {
    const toasts: ToastItem[] = [];
    render(<Toaster toasts={toasts} />);
    expect(screen.getByTestId('toaster-container')).toBeInTheDocument();
  });

  it('renders the Toaster component with the toast list provided', () => {
    const toasts: ToastItem[] = [
      { id: '1', type: 'info', title: 'This is an info toast' },
      { id: '2', type: 'success', title: 'This is a success toast' },
      { id: '3', type: 'error', title: 'This is an error toast' },
    ];
    render(<Toaster toasts={toasts} />);
    expect(screen.getByTestId('toaster-container')).toBeInTheDocument();
    expect(screen.getByTestId('1')).toBeInTheDocument();
    expect(screen.getByTestId('2')).toBeInTheDocument();
    expect(screen.getByTestId('3')).toBeInTheDocument();
  });

  it('renders the Toaster component with children', () => {
    const toasts: ToastItem[] = [
      {
        id: '1',
        type: 'info',
        title: 'This is an info toast',
        children: <p>This is info message</p>,
      },
    ];
    render(<Toaster toasts={toasts} />);
    expect(screen.getByTestId('toaster-container')).toBeInTheDocument();
    expect(screen.queryByText('This is info message')).toBeInTheDocument();
  });
});
