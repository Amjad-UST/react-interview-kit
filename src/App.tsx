import { useState } from 'react';
import './App.css'
import Toaster from './components/Toaster/Toaster';

function App() {

  const [showInfoToast, setShowInfoToast] = useState<boolean>(false);
  const [showSuccessToast, setShowSuccessToast] = useState<boolean>(false);
  const [showErrorToast, setShowErrorToast] = useState<boolean>(false);

  return (
    <>
      <h1>React Interview Kit</h1>
      <div>
        <button aria-label="info-button" onClick={() => setShowInfoToast(true)}>Info Toast</button>
        <Toaster showToast={showInfoToast} type="info" title="This is an Info Toast" onClose={() => setShowInfoToast(false)}></Toaster>
      </div>
      <div>
        <button aria-label="success-button" onClick={() => setShowSuccessToast(true)}>Success Toast</button>
        <Toaster showToast={showSuccessToast} type="success" title="This is Success Toast" onClose={() => setShowSuccessToast(false)}></Toaster>
      </div>
      <div>
        <button aria-label="error-button" onClick={() => setShowErrorToast(true)}>Error Toast</button>
        <Toaster showToast={showErrorToast} type="error" title="This is Error Toast" onClose={() => setShowErrorToast(false)}></Toaster>
      </div>
    </>
  )
}

export default App
