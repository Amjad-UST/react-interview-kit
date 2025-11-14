import "./Toaster.css"

import { type ReactNode } from "react";

type toastInfoType = 'info' | 'success' | 'error'

interface ToasterProps {
    showToast: boolean;
    type: toastInfoType;
    title: string;
    children?: ReactNode;
    onClose?: () => void;
}

const Toaster: React.FC<ToasterProps> = ({ showToast, type, title, children }) => {


    if (!showToast) {
        return null;
    }


    return (

        <div data-testid="toaster-container" className="toaster-container">
            <div className={`toast-content toast-content-${type}`}>
                <h2>{title}</h2>
                {children}
            </div>
        </div>
    )
}

export default Toaster;