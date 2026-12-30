import React from "react";
import { Loader2 } from "lucide-react";
import type { ButtonProps } from "./button.types";
import { baseButtonStyle, buttonVariants, buttonSizes } from "./button.styles";

const actionLabelMap: Record<string, string> = {
    submit: "Submit", save: "Save", update: "Update",
    approve: "Approve", reject: "Reject", cancel: "Cancel",
    reset: "Reset", back: "Back",
};

export const Button: React.FC<ButtonProps> = ({
    label, action, variant = "primary", size = "md", loading = false,
    icon, className = "", disabled, children, ...props
}) => {
    const finalLabel = label || children || (action ? actionLabelMap[action] : "");
    return (
        <button
            className={`${baseButtonStyle} ${buttonVariants[variant]} ${buttonSizes[size]} ${className}`}
            disabled={loading || disabled}
            aria-busy={loading || undefined}
            {...props}
        >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {icon && !loading && <span className="flex items-center">{icon}</span>}
            {finalLabel}
        </button>
    );
};

export default Button;
