import { useState, type ReactNode } from 'react';
import type { ToastType, ToastItem } from '../types/toast';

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
    timeout: number = 5000,
  ) => {
    const toastId = crypto.randomUUID();
    const toast = createToast(toastId, type, title, children, timeout);
    setToasts((prev) => [...prev, toast]);

    setTimeout(() => {
      removeToast(toast.id);
    }, timeout);
  };
  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };
  return {
    toasts,
    addToast,
    removeToast,
  };
}
