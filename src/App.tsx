import './App.css';
import { useToastManager } from './hooks/useToastManager';
import Toaster from './components/Toaster/Toaster';
function App() {
  const { toasts, addToast } = useToastManager();
  return (
    <>
      <h2>React Reusable Toaster Component</h2>
      <button
        aria-label="info-button"
        onClick={() => addToast('info', 'This is an info toast')}
      >
        Info Toast
      </button>
      <button
        aria-label="success-button"
        onClick={() => addToast('success', 'This is success toast')}
      >
        Success Toast
      </button>
      <button
        aria-label="error-button"
        onClick={() => addToast('error', 'This is error toast')}
      >
        Error Toast
      </button>
      <Toaster toasts={toasts} />
    </>
  );
}

export default App;
