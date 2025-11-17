import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Toaster from './Toaster';
import type { ToastItem } from '../../types/toast';
import { TOAST_TYPE } from '../../constants/constants';

const sampleToasts: ToastItem[] = [
  { id: '1', type: TOAST_TYPE.INFO, title: 'This is an info toast' },
  { id: '2', type: TOAST_TYPE.SUCCESS, title: 'This is a success toast' },
  { id: '3', type: TOAST_TYPE.ERROR, title: 'This is an error toast' },
];

const renderToast = (toasts: ToastItem[]) => {
  render(<Toaster toasts={toasts} />);
  return screen.getByTestId('toaster-container');
};

describe('Toaster component tests', () => {
  it('renders the Toaster componenet initially with toasts as []', () => {
    const conatiner = renderToast([]);
    expect(conatiner).toBeInTheDocument();
  });

  it('renders the Toaster component with the toast list provided', () => {
    renderToast(sampleToasts);
    for (const toast of sampleToasts) {
      expect(screen.getByTestId(toast.id)).toBeInTheDocument();
    }
  });

  it('renders the Toaster component with children', () => {
    const toasts: ToastItem[] = [
      {
        id: '1',
        type: TOAST_TYPE.INFO,
        title: 'This is an info toast',
        children: <p>This is info message</p>,
      },
    ];
    renderToast(toasts);
    expect(screen.queryByText('This is info message')).toBeInTheDocument();
  });
});
