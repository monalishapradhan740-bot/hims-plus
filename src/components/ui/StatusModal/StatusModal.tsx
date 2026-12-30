import React from "react";
import Modal from "../Modal/Modal";
import { PartyPopper, AlertCircle, AlertTriangle, HelpCircle, Info } from "lucide-react";

export type StatusModalType = "success" | "error" | "warning" | "info" | "confirm";

interface StatusModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm?: () => void;
    type?: StatusModalType;
    title?: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
}

const StatusModal: React.FC<StatusModalProps> = ({
    isOpen, onClose, onConfirm, type = "success", title, message,
    confirmText = "OK", cancelText = "Cancel",
}) => {

    React.useEffect(() => {
        if (!isOpen || type === "confirm") return;
        const t = setTimeout(onClose, 3000);
        return () => clearTimeout(t);
    }, [isOpen, type, onClose]);
    const getIcon = () => {
        switch (type) {
            case "success": return <PartyPopper className="w-12 h-12 text-emerald-500" />;
            case "error": return <AlertCircle className="w-12 h-12 text-rose-500" />;
            case "warning": return <AlertTriangle className="w-12 h-12 text-amber-500" />;
            case "confirm": return <HelpCircle className="w-12 h-12 text-primary" />;
            default: return <Info className="w-12 h-12 text-primary" />;
        }
    };

    const getDefaultTitle = () => {
        switch (type) {
            case "success": return "Successful!";
            case "error": return "Error!";
            case "warning": return "Warning!";
            case "confirm": return "Confirm Action";
            default: return "Information";
        }
    };

    const getHalo = () => {
        switch (type) {
            case "success": return "bg-emerald-50 ring-emerald-50/60 dark:bg-emerald-500/10 dark:ring-emerald-500/5";
            case "error": return "bg-rose-50 ring-rose-50/60 dark:bg-rose-500/10 dark:ring-rose-500/5";
            case "warning": return "bg-amber-50 ring-amber-50/60 dark:bg-amber-500/10 dark:ring-amber-500/5";
            default: return "bg-primary/10 ring-primary/5";
        }
    };

    const getButtonColor = () => {
        switch (type) {
            case "success": return "bg-success";
            case "error": return "bg-red-600";
            case "warning": return "bg-yellow-500";
            default: return "btn-primary-surface";
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="xs" showCloseButton={false} closeOnBackdropClick={type !== "confirm"}>
            <div className="flex flex-col items-center text-center p-2">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 ring-8 ${getHalo()}`}>
                    {getIcon()}
                </div>
                <h3 className="font-heading text-xl font-semibold text-foreground mb-1">{title || getDefaultTitle()}</h3>
                <p className="text-muted text-sm mb-6 px-2 leading-relaxed">{message}</p>
                <div className={`w-full px-4 ${type === "confirm" ? "flex gap-2" : "flex justify-center"}`}>
                    {type === "confirm" && (
                        <button type="button" onClick={onClose} className="flex-1 h-10 px-4 rounded-lg text-foreground font-semibold text-sm border border-input-border hover:border-primary/50 hover:bg-surface-hover hover:text-primary transition-all">
                            {cancelText}
                        </button>
                    )}
                    <button
                        type="button"
                        onClick={onConfirm || onClose}
                        className={`${type === "confirm" ? "flex-1" : "min-w-[120px]"} h-10 px-6 rounded-lg text-white font-semibold text-sm shadow-sm hover:brightness-[1.05] transition-all ${getButtonColor()}`}
                    >
                        {confirmText}
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default StatusModal;
