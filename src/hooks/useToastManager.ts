import { useState, type ReactNode } from 'react';
import type { ToastType, ToastItem } from '../types/toast';
import { TOASTER_CONSTANTS } from '../constants/constants';

export const createToast = (
  id: string,
  type: ToastType,
  title: string,
  children?: ReactNode,
  timeout?: number,
): ToastItem => ({
  id,
  type,
  title,
  children,
  timeout,
});

export function useToastManager() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = (
    type: ToastType,
    title: string,
    children?: ReactNode,
    timeout: number = TOASTER_CONSTANTS.DEFAULT_TIMEOUT,
  ) => {
    const toastId = crypto.randomUUID();
    const toast = createToast(toastId, type, title, children, timeout);
    setToasts((prev) => [...prev, toast]);

    setTimeout(() => {
      removeToast(toast.id);
    }, timeout);
  };
  const removeToast = (toastId: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== toastId));
  };
  return {
    toasts,
    addToast,
    removeToast,
  };
}
