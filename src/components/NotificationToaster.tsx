import React, { useState } from 'react';
import type { Toast } from '../types/Toast';
import './NotificationToaster.css';

interface ToastProps{
    timeduration:number
}
const NotificationToaster:React.FC<ToastProps>=({timeduration})=>{
    console.log(timeduration);
const [toasts, setToasts] = useState<Toast[]>([])

const showToast= (message: string, 
    type: Toast['type'] = 'info',) => {
    const id = Date.now().toString();
    const newToast: Toast = { id, message, type };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      removeToast(id);
    },timeduration )
}
   const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };
  return (
    <div>
      <div className="toast-buttons">
        <button onClick={() => showToast('Success!', 'success')}>Success</button>
        <button onClick={() => showToast('Error!', 'error')}>Error</button>
        <button onClick={() => showToast('Info!', 'info')}>Info</button>
        <button onClick={() => showToast('Warning!', 'warning')}>Warning</button>
      </div>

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

export default NotificationToaster;