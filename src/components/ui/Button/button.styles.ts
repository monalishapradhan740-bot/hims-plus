import type { ButtonVariant, ButtonSize } from "./button.types";

export const buttonVariants: Record<ButtonVariant, string> = {
    primary:
        "btn-primary-surface text-white shadow-sm shadow-primary/25 hover:shadow-md hover:shadow-primary/30 hover:brightness-[1.05]",
    success: "bg-success text-white shadow-sm shadow-success/25 hover:bg-success/90",
    danger: "bg-danger text-white shadow-sm shadow-danger/25 hover:bg-danger/90",
    warning: "bg-warning text-white shadow-sm shadow-warning/25 hover:bg-warning/90",
    secondary: "bg-secondary text-white shadow-sm hover:bg-secondary/90",
    outline:
        "border border-input-border bg-card-bg text-foreground shadow-sm hover:border-primary/50 hover:bg-surface-hover hover:text-primary",
    ghost: "text-foreground hover:bg-surface-hover hover:text-primary",
};

export const buttonSizes: Record<ButtonSize, string> = {
    sm: "h-8 px-3 text-xs",
    md: "h-10 px-4 text-sm",
    lg: "h-11 px-6 text-[15px]",
};

export const baseButtonStyle =
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold transition-all duration-200 outline-none focus-visible:ring-4 focus-visible:ring-primary/20 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 disabled:shadow-none";
