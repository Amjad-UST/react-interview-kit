import type { ReactNode } from 'react';
import type { TOAST_TYPE } from '../constants/constants';
export type ToastType = (typeof TOAST_TYPE)[keyof typeof TOAST_TYPE];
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
