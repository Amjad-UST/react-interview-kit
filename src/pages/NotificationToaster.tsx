import React,{useState} from 'react'
import Toaster from '../components/Toaster';
import "./NotificationToaster.css";
import type { Toast } from '../types/Toast';
interface ToastDurationProp{
  timeduration:number
}

const NotificationToaster:React.FC<ToastDurationProp>=({timeduration})=> {
  const [toasts, setToasts] = useState<Toast[]>([])
  
  const showToast= (message: string, 
      type: Toast['type'] = 'info') => {
      const id = Date.now().toString();
      const newToast: Toast = { id, message, type };
      setToasts((prev) => [...prev, newToast]);
  
      setTimeout(() => {
        removeToast(id);
      },timeduration)
  }
     const removeToast = (id: string) => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    };
  return (
    <div className="toast-buttons">
        <button onClick={() => showToast('Success!', 'success')}>Success</button>
        <button onClick={() => showToast('Error!', 'error')}>Error</button>
        <button onClick={() => showToast('Info!', 'info')}>Info</button>
        <button onClick={() => showToast('Warning!', 'warning')}>Warning</button>
        <Toaster toasts={toasts} removeToast={removeToast}/>
      </div>
  )
}

export default NotificationToaster;