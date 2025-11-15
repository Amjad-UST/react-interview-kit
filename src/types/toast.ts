import type { ReactNode } from 'react';

export type ToastType = 'info' | 'success' | 'error';

export interface ToastItem {
  id: string;
  type: ToastType;
  title: string;
  children?: ReactNode;
  timeout?: number;
}

export interface ToasterProps {
  toasts: ToastItem[];
}
