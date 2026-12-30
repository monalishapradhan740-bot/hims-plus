import React from 'react';
import { createPortal } from 'react-dom';
import { Info, AlertTriangle, AlertCircle, CheckCircle2 } from 'lucide-react';

interface DialogModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title?: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    type?: 'info' | 'warning' | 'danger' | 'success';
    closeOnBackdropClick?: boolean;
}

const iconMap = {
    danger:  { Icon: AlertCircle,  color: 'text-red-500',    bg: 'bg-red-50 dark:bg-red-500/10'    },
    warning: { Icon: AlertTriangle, color: 'text-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-500/10' },
    success: { Icon: CheckCircle2, color: 'text-green-500',  bg: 'bg-green-50 dark:bg-green-500/10' },
    info:    { Icon: Info,         color: 'text-primary',    bg: 'bg-primary/10'   },
};

const confirmBtnColor: Record<string, string> = {
    danger:  'bg-red-500 hover:bg-red-600',
    warning: 'bg-yellow-500 hover:bg-yellow-600',
    success: 'bg-green-500 hover:bg-green-600',
    info:    'btn-primary-surface hover:brightness-[1.05]',
};

const DialogModal: React.FC<DialogModalProps> = ({
    isOpen, onClose, onConfirm,
    title = 'Confirm Action', message,
    confirmText = 'Confirm', cancelText = 'Cancel',
    type = 'info', closeOnBackdropClick = false,
}) => {
    React.useEffect(() => {
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
        if (isOpen) { document.addEventListener('keydown', onKey); document.body.style.overflow = 'hidden'; }
        return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const { Icon, color, bg } = iconMap[type];

    const dialogContent = (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4">
            {/* backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                onClick={closeOnBackdropClick ? onClose : undefined}
                aria-hidden="true"
            />

            {/* dialog */}
            <div
                role="dialog" aria-modal="true"
                className="relative w-full max-w-sm bg-card-bg rounded-2xl shadow-2xl overflow-hidden ring-1 ring-black/5 animate-dialog"
            >
                {/* header */}
                <div className="modal-header-surface flex items-center justify-between px-4 py-3">
                    <span className="text-sm font-semibold text-white">{title}</span>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-white/15 transition-colors text-white" aria-label="Close">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* body */}
                <div className="flex flex-col items-center text-center px-6 py-6 gap-3">
                    <div className={`p-3.5 rounded-2xl ${bg}`}>
                        <Icon className={`w-9 h-9 ${color}`} />
                    </div>
                    <p className="text-sm text-foreground leading-relaxed">{message}</p>
                </div>

                {/* footer */}
                <div className="flex gap-2 px-5 pb-5">
                    <button
                        type="button" onClick={onClose}
                        className="flex-1 h-10 text-sm font-semibold rounded-lg border border-input-border text-foreground hover:border-primary/50 hover:bg-surface-hover hover:text-primary transition-all"
                    >
                        {cancelText}
                    </button>
                    <button
                        type="button" onClick={onConfirm}
                        className={`flex-1 h-10 text-sm font-semibold rounded-lg text-white shadow-sm transition-all ${confirmBtnColor[type]}`}
                    >
                        {confirmText}
                    </button>
                </div>
            </div>

            <style>{`
                @keyframes dialogIn {
                    from { opacity: 0; transform: scale(0.93) translateY(8px); }
                    to   { opacity: 1; transform: scale(1)    translateY(0);   }
                }
                .animate-dialog { animation: dialogIn 0.18s ease-out forwards; }
            `}</style>
        </div>
    );

    return createPortal(dialogContent, document.body);
};

export default DialogModal;
