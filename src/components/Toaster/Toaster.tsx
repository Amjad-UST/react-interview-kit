import { createPortal } from "react-dom";
import "./Toaster.css"

import { useEffect, type ReactNode } from "react";

type toastInfoType = 'info' | 'success' | 'error'

interface ToasterProps {
    showToast: boolean;
    type: toastInfoType;
    title: string;
    children?: ReactNode;
    onClose: () => void;
    timeout?: number;
}

const Toaster: React.FC<ToasterProps> = ({ showToast, type, title, children, onClose, timeout=5000 }) => {
    useEffect(() => {
        if (!showToast) return;

        const timer = setTimeout(() => {
            onClose?.();
        }, timeout);

        return () => clearTimeout(timer);
    }, [showToast]);

    if (!showToast) {
        return null;
    }
    const container = document.getElementById("toaster-container");
    if (!container) return null;
    return createPortal(
        <div className={`toast-content toast-content-${type}`}>
            <h4>{title}</h4>
            {children}
        </div>
        , container)

}

export default Toaster;