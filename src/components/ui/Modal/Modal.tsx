import React from "react";
import { createPortal } from "react-dom";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl" | "7xl" | "full";
    footer?: React.ReactNode;
    showCloseButton?: boolean;
    closeOnBackdropClick?: boolean;
    animation?: "scale" | "top";
}

const sizeClasses: Record<string, string> = {
    xs: "max-w-xs",
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    "2xl": "max-w-2xl",
    "3xl": "max-w-3xl",
    "4xl": "max-w-4xl",
    "5xl": "max-w-5xl",
    "6xl": "max-w-6xl",
    "7xl": "max-w-7xl",
    full: "max-w-full mx-4",
};

export const ModalFooter: React.FC<{
    onClose?: () => void;
    onConfirm?: () => void;
    confirmText?: string;
    cancelText?: string;
    showCancel?: boolean;
    showConfirm?: boolean;
    confirmDisabled?: boolean;
}> = ({ onClose, onConfirm, confirmText = "Confirm", cancelText = "Cancel", showCancel = true, showConfirm = true, confirmDisabled = false }) => (
    <div className="flex justify-end gap-3 pt-5 border-t border-card-border">
        {showCancel && onClose && (
            <button type="button" onClick={onClose} className="h-10 px-4 rounded-lg text-sm font-semibold transition-all border border-input-border bg-card-bg text-foreground hover:border-primary/50 hover:bg-surface-hover hover:text-primary">
                {cancelText}
            </button>
        )}
        {showConfirm && onConfirm && (
            <button type="button" onClick={onConfirm} disabled={confirmDisabled} className="h-10 px-5 rounded-lg text-sm font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed btn-primary-surface text-white shadow-sm shadow-primary/25 hover:brightness-[1.05]">
                {confirmText}
            </button>
        )}
    </div>
);

const Modal: React.FC<ModalProps> = ({
    isOpen, onClose, title, children, size = "md",
    footer, showCloseButton = true, closeOnBackdropClick = true, animation = "scale",
}) => {
    React.useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
        if (isOpen) { document.addEventListener("keydown", handleEscape); document.body.style.overflow = "hidden"; }
        return () => { document.removeEventListener("keydown", handleEscape); document.body.style.overflow = "unset"; };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const modalContent = (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className={`absolute inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}
                onClick={closeOnBackdropClick ? onClose : undefined}
                aria-hidden="true"
            />
            <div
                className={`relative w-full ${sizeClasses[size]} transform transition-all duration-500 ease-out ${animation === "top"
                    ? isOpen ? "translate-y-0 opacity-100" : "-translate-y-20 opacity-0"
                    : isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}
                role="dialog" aria-modal="true"
            >
                <div className="bg-card-bg rounded-2xl shadow-2xl overflow-hidden ring-1 ring-black/5 animate-modalIn">
                    {title && (
                        <div className="modal-header-surface px-5 py-3.5">
                            <div className="flex items-center justify-between">
                                <h2 className="font-heading text-[17px] font-semibold text-white">{title}</h2>
                                {showCloseButton && (
                                    <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/15 transition-colors text-white/90 hover:text-white" aria-label="Close modal">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                )}
                            </div>
                        </div>
                    )}
                    <div className="p-6 max-h-[70vh] overflow-y-auto text-foreground">{children}</div>
                    {footer && <div className="px-6 py-4 border-t border-card-border bg-modal-footer">{footer}</div>}
                </div>
            </div>
        </div>
    );

    return createPortal(modalContent, document.body);
};

export default Modal;
