import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useToastManager } from './useToastManager';
import { TOASTER_CONSTANTS } from '../constants/constants';

describe('useToastManager hook test cases', () => {
  it('should initiaize with empty toasts', () => {
    const { result } = renderHook(() => useToastManager());
    expect(result.current.toasts).toEqual([]);
  });

  it('should add a new toast to the toast list', () => {
    const { result } = renderHook(() => useToastManager());
    // Adding an info toast
    act(() => {
      result.current.addToast('info', 'This is an info toast');
    });
    expect(result.current.toasts.length).toBe(1);
    expect(result.current.toasts[0].type).toBe('info');
    expect(result.current.toasts[0].title).toBe('This is an info toast');
    // Adding a success toast
    act(() => {
      result.current.addToast('success', 'This is a success toast');
    });
    expect(result.current.toasts.length).toBe(2);
    expect(result.current.toasts[1].type).toBe('success');
    expect(result.current.toasts[1].title).toBe('This is a success toast');
    // Adding an error toast
    act(() => {
      result.current.addToast('error', 'This is an error toast');
    });
    expect(result.current.toasts.length).toBe(3);
    expect(result.current.toasts[2].type).toBe('error');
    expect(result.current.toasts[2].title).toBe('This is an error toast');
  });

  it('should remove toasts when removeToast() is called', () => {
    const { result } = renderHook(() => useToastManager());
    act(() => {
      result.current.addToast('info', 'This is an info toast');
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
      result.current.addToast('info', 'This is an info toast');
    });
    expect(result.current.toasts.length).toBe(1);
    act(() => {
      vi.advanceTimersByTime(TOASTER_CONSTANTS.DEFAULT_TIMEOUT);
    });
    expect(result.current.toasts.length).toBe(0);
  });
});
