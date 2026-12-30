

import type { ActionButtonProps } from "./action.types";
import { ACTION_CONFIG } from "./action.config";
import { actionColorMap, baseActionStyle } from "./action.styles";

export default function ActionButtons({
    actions,
    onAction,
    toggleValue = false,
    disabledActions = [],
}: ActionButtonProps) {
    return (
        <div className="flex items-center gap-2">
            {actions.map((action) => {
                const config = ACTION_CONFIG[action];
                const isDisabled = disabledActions.includes(action) || (action === 'edit' && !toggleValue);

                if (action === "toggle") {
                    const isToggleDisabled = disabledActions.includes("toggle");
                    return (
                        <button
                            key="toggle"
                            role="switch"
                            aria-checked={toggleValue}
                            aria-label="Toggle Status"
                            title={isToggleDisabled ? "Toggle Status (Disabled)" : (toggleValue ? "Click to Deactivate" : "Click to Activate")}
                            onClick={() => !isToggleDisabled && onAction?.("toggle")}
                            disabled={isToggleDisabled}
                            className={`w-8 h-4 rounded-full px-0.5 transition-colors duration-200 ease-in-out ${isToggleDisabled ? "opacity-50 cursor-not-allowed" : ""}
                                ${toggleValue ? "bg-toggle-bg-active" : "bg-toggle-bg-inactive"}`}
                        >
                            <span
                                className={`w-3 h-3 bg-white rounded-full block transition-transform duration-200 ease-in-out shadow-sm
                                    ${toggleValue ? "translate-x-4" : ""}`}
                            />
                        </button>
                    );
                }

                const Icon = config.icon;

                return (
                    <button
                        key={action}
                        title={isDisabled ? `${config.label} (Disabled)` : config.label}
                        onClick={() => !isDisabled && onAction?.(action)}
                        disabled={isDisabled}
                        className={`${baseActionStyle} transition-colors duration-200 ${isDisabled ? "bg-slate-200 text-slate-400 cursor-not-allowed" : actionColorMap[config.color]}`}
                    >
                        <Icon size={14} />
                    </button>
                );
            })}
        </div>
    );
}
