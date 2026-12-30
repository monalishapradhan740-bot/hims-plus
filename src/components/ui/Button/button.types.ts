import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "success" | "danger" | "warning" | "secondary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";
export type ButtonAction = "submit" | "save" | "update" | "approve" | "reject" | "cancel" | "reset" | "back";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    label?: string;
    action?: ButtonAction;
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
    icon?: ReactNode;
}
