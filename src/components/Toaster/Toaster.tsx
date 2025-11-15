import './Toaster.css';
import type { ToasterProps } from '../../types/toast';

const Toaster: React.FC<ToasterProps> = ({ toasts }) => {
  return (
    <div data-testid="toaster-container" className="toaster-container">
      {toasts.map((toast) => (
        <div
          data-testid={toast.id}
          key={toast.id}
          className={`toast-content toast-content-${toast.type}`}
        >
          <strong>{toast.title}</strong>
          {toast.children && toast.children}
        </div>
      ))}
    </div>
  );
};

export default Toaster;
