import { forwardRef } from "react";
import React from "react";
import { inputBase, inputNormal, inputError, inputDisabled } from "./inputStyles";

const Input = forwardRef<HTMLInputElement, any>(
    ({ label, error, disabled, required, helpText, id, wrapperClassName = "", labelClassName = "", errorClassName = "", type, maxLength, onKeyDown, ...props }, ref) => {
        const inputId = id || `input-${props.name || "field"}`;

        const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
            if (type === 'tel') {
                const allowed = ['Backspace', 'Delete', 'Tab', 'Escape', 'Enter', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];
                if (!allowed.includes(e.key) && !/^\d$/.test(e.key)) {
                    e.preventDefault();
                    return;
                }
                if (maxLength && e.currentTarget.value.length >= maxLength && !allowed.includes(e.key)) {
                    e.preventDefault();
                    return;
                }
            }
            onKeyDown?.(e);
        };


        const handleInput = (e: React.FormEvent<HTMLInputElement>) => {
            if (type === 'tel' && maxLength) {
                const el = e.currentTarget;
                const cleaned = el.value.replace(/\D/g, '').slice(0, maxLength);
                if (el.value !== cleaned) {
                    el.value = cleaned;
                }
            }
        };

        return (
            <div className={wrapperClassName}>
                {label && (
                    <label htmlFor={inputId} className={`block text-[13px] font-medium text-foreground mb-1.5 leading-none ${labelClassName}`}>
                        {label}{required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                )}
                <input
                    ref={ref}
                    id={inputId}
                    type={type}
                    maxLength={maxLength}
                    {...props}
                    disabled={disabled}
                    onKeyDown={handleKeyDown}
                    onInput={handleInput}
                    className={[inputBase, error ? inputError : inputNormal, disabled ? inputDisabled : ""].join(" ")}
                />
                {helpText && !error && <p className="mt-1.5 text-[12px] text-gray-500 leading-none">{helpText}</p>}
                {error && <p className={`mt-1.5 text-[12px] font-medium text-red-600 leading-none ${errorClassName}`}>{error}</p>}
            </div>
        );
    }
);

Input.displayName = "Input";
export default Input;
