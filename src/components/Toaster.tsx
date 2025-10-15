import React from 'react';
import type { Toast } from '../types/Toast';
import './Toaster.css';

interface ToastProps{
     toasts: Toast[];
     removeToast: (id: string) => void;
}
const Toaster:React.FC<ToastProps>=({toasts,removeToast})=>{
  return (
    <div>
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast toast-${toast.type}`}>
            <span>{toast.message}</span>
            <button className="toast-close" onClick={() => removeToast(toast.id)}>✕</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Toaster;