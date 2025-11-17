import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useToastManager } from './useToastManager';
import { TOAST_TYPE, TOASTER_CONSTANTS } from '../constants/constants';

describe('useToastManager hook test cases', () => {
  it('should initiaize with empty toasts', () => {
    const { result } = renderHook(() => useToastManager());
    expect(result.current.toasts).toEqual([]);
  });

  it('should add a new toast to the toast list', () => {
    const { result } = renderHook(() => useToastManager());

    const sampleToatsToBeAdded = [
      { type: TOAST_TYPE.INFO, title: 'This is an info toast' },
      { type: TOAST_TYPE.SUCCESS, title: 'This is a success toast' },
      { type: TOAST_TYPE.ERROR, title: 'This is an error toast' },
    ];
    sampleToatsToBeAdded.forEach(({ type, title }, i) => {
      act(() => {
        result.current.addToast(type, title);
      });
      expect(result.current.toasts.length).toBe(i + 1);
      const newToast = result.current.toasts[i];
      expect(newToast.type).toBe(type);
      expect(newToast.title).toBe(title);
    });
  });

  it('should remove toasts when removeToast() is called', () => {
    const { result } = renderHook(() => useToastManager());
    act(() => {
      result.current.addToast(TOAST_TYPE.INFO, 'This is an info toast');
    });
    const toastId = result.current.toasts[0].id;
    act(() => {
      result.current.removeToast(toastId);
    });
    expect(result.current.toasts.length).toBe(0);
  });

  it('should auto dismiss toasts automatically after the default timeout', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useToastManager());
    act(() => {
      result.current.addToast(TOAST_TYPE.INFO, 'This is an info toast');
    });
    expect(result.current.toasts.length).toBe(1);
    act(() => {
      vi.advanceTimersByTime(TOASTER_CONSTANTS.DEFAULT_TIMEOUT);
    });
    expect(result.current.toasts.length).toBe(0);
  });
});
