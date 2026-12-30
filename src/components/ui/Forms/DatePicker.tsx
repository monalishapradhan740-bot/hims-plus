import React, { forwardRef, useMemo } from "react";
import ReactDOM from "react-dom";
import ReactDatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X, Clock } from "lucide-react";
import { inputBase, inputNormal, inputError, inputDisabled } from "./inputStyles";

interface DatePickerProps {
    label?: string;
    error?: string;
    helpText?: string;
    wrapperClassName?: string;
    labelClassName?: string;
    errorClassName?: string;
    value?: string;
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    name?: string;
    id?: string;
    onBlur?: () => void;
    minDate?: string | Date;
    maxDate?: string | Date;
    type?: string;
}

const MONTH_NAMES = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

// Helper to parse dates including "today" keyword
const getParsedLimitDate = (limit: string | Date | undefined, isMin: boolean): Date | undefined => {
    if (!limit) return undefined;
    let date: Date;
    if (limit instanceof Date) {
        date = new Date(limit);
    } else if (limit === "today") {
        date = new Date();
    } else {
        date = new Date(limit);
    }
    if (isNaN(date.getTime())) return undefined;

    if (isMin) {
        date.setHours(0, 0, 0, 0);
    } else {
        date.setHours(23, 59, 59, 999);
    }
    return date;
};

const DatePicker = forwardRef<any, DatePickerProps>(
    ({ label, error, helpText, wrapperClassName = "", labelClassName = "", errorClassName = "", disabled, required, id, value, onChange, placeholder, name, onBlur, minDate, maxDate, type = "date" }, ref) => {
        const inputId = id || `datepicker-${name || "field"}`;

        const isTimeType = type === "time";
        const isDateTimeType = type === "datetime-local";
        const showTime = isTimeType || isDateTimeType;
        const selectedDate = useMemo(() => {
            if (!value) return null;
            if (isTimeType) {
                const parts = value.split(":");
                const hours = parseInt(parts[0], 10);
                const minutes = parseInt(parts[1], 10);
                const d = new Date();
                if (!isNaN(hours) && !isNaN(minutes)) {
                    d.setHours(hours, minutes, 0, 0);
                    return d;
                }
                return null;
            }
            const parsed = new Date(value);
            return isNaN(parsed.getTime()) ? null : parsed;
        }, [value, isTimeType]);

        const handleDateChange = (date: Date | null) => {
            let formatted = "";
            if (date) {
                if (isTimeType) {
                    const hours = String(date.getHours()).padStart(2, "0");
                    const minutes = String(date.getMinutes()).padStart(2, "0");
                    formatted = `${hours}:${minutes}`;
                } else if (isDateTimeType) {
                    const pad = (n: number) => String(n).padStart(2, '0');
                    formatted = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
                } else {
                    const pad = (n: number) => String(n).padStart(2, '0');
                    formatted = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
                }
            }
            onChange?.({
                target: { value: formatted, name }
            } as React.ChangeEvent<HTMLInputElement>);
        };

        const minLimit = useMemo(() => getParsedLimitDate(minDate, true), [minDate]);
        const maxLimit = useMemo(() => getParsedLimitDate(maxDate, false), [maxDate]);

        const yearOptions = useMemo(() => {
            const currentYear = new Date().getFullYear();
            let startYear = currentYear + 10;
            let endYear = currentYear - 110;

            if (maxLimit) startYear = maxLimit.getFullYear();
            if (minLimit) endYear = minLimit.getFullYear();

            const length = Math.max(1, startYear - endYear + 1);
            return Array.from({ length }, (_, i) => startYear - i);
        }, [minLimit, maxLimit]);

        const dateFormatStr = isTimeType
            ? "h:mm aa"
            : isDateTimeType
                ? "dd/MM/yyyy h:mm aa"
                : "dd/MM/yyyy";

        return (
            <div className={wrapperClassName}>

                {label && (
                    <label htmlFor={inputId} className={`block text-[13px] font-medium text-foreground mb-1.5 leading-none ${labelClassName}`}>
                        {label}{required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                )}
                <div className="relative">
                    <ReactDatePicker
                        ref={ref}
                        selected={selectedDate}
                        onChange={handleDateChange}
                        disabled={disabled}
                        onBlur={onBlur}
                        placeholderText={placeholder || (isTimeType ? "hh:mm aa" : "dd/mm/yyyy")}
                        dateFormat={dateFormatStr}
                        showTimeSelect={showTime}
                        showTimeSelectOnly={isTimeType}
                        timeIntervals={15}
                        timeCaption="Time"
                        minDate={minLimit}
                        maxDate={maxLimit}
                        className={[
                            inputBase,
                            "pr-12 cursor-pointer",
                            error ? inputError : inputNormal,
                            disabled ? inputDisabled : "",
                        ].join(" ")}
                        wrapperClassName="w-full"
                        id={inputId}
                        popperContainer={({ children }) => ReactDOM.createPortal(children, document.body)}
                        renderCustomHeader={isTimeType ? undefined : ({
                            date,
                            changeYear,
                            changeMonth,
                            decreaseMonth,
                            increaseMonth,
                            prevMonthButtonDisabled,
                            nextMonthButtonDisabled,
                        }) => {
                            const year = date.getFullYear();
                            const minMonth = (minLimit && minLimit.getFullYear() === year) ? minLimit.getMonth() : 0;
                            const maxMonth = (maxLimit && maxLimit.getFullYear() === year) ? maxLimit.getMonth() : 11;

                            return (
                                <div className="flex items-center justify-between px-2 py-1 bg-transparent">
                                    <button
                                        type="button"
                                        onClick={decreaseMonth}
                                        disabled={prevMonthButtonDisabled}
                                        className="p-1 rounded hover:bg-muted/10 text-foreground disabled:opacity-40 cursor-pointer"
                                    >
                                        <ChevronLeft size={16} />
                                    </button>
                                    <div className="flex gap-1">
                                        <select
                                            value={date.getMonth()}
                                            onChange={({ target: { value } }) => changeMonth(Number(value))}
                                            className="bg-transparent border-0 outline-none text-[13px] font-semibold text-foreground cursor-pointer hover:bg-muted/10 p-1 rounded transition-colors"
                                        >
                                            {MONTH_NAMES.map((name, index) => {
                                                const isMonthDisabled = index < minMonth || index > maxMonth;
                                                if (isMonthDisabled) return null;
                                                return (
                                                    <option key={name} value={index} className="bg-background text-foreground">{name}</option>
                                                );
                                            })}
                                        </select>
                                        <select
                                            value={date.getFullYear()}
                                            onChange={({ target: { value } }) => {
                                                const newYear = Number(value);
                                                if (minLimit && minLimit.getFullYear() === newYear && date.getMonth() < minLimit.getMonth()) {
                                                    changeMonth(minLimit.getMonth());
                                                }
                                                if (maxLimit && maxLimit.getFullYear() === newYear && date.getMonth() > maxLimit.getMonth()) {
                                                    changeMonth(maxLimit.getMonth());
                                                }
                                                changeYear(newYear);
                                            }}
                                            className="bg-transparent border-0 outline-none text-[13px] font-semibold text-foreground cursor-pointer hover:bg-muted/10 p-1 rounded transition-colors"
                                        >
                                            {yearOptions.map(y => (
                                                <option key={y} value={y} className="bg-background text-foreground">{y}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={increaseMonth}
                                        disabled={nextMonthButtonDisabled}
                                        className="p-1 rounded hover:bg-muted/10 text-foreground disabled:opacity-40 cursor-pointer"
                                    >
                                        <ChevronRight size={16} />
                                    </button>
                                </div>
                            );
                        }}
                    />

                    {/* Control overlay */}
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1.5 z-10 pointer-events-none">
                        {value && !disabled && (
                            <X
                                size={14}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleDateChange(null);
                                }}
                                className="text-muted-foreground hover:text-red-500 cursor-pointer pointer-events-auto transition-colors"
                            />
                        )}
                        {isTimeType ? (
                            <Clock
                                size={16}
                                className={`text-muted-foreground ${disabled ? "text-muted-foreground/50 cursor-not-allowed" : error ? "text-red-500" : ""}`}
                            />
                        ) : (
                            <CalendarIcon
                                size={16}
                                className={`text-muted-foreground ${disabled ? "text-muted-foreground/50 cursor-not-allowed" : error ? "text-red-500" : ""}`}
                            />
                        )}
                    </div>
                </div>
                {helpText && !error && <p className="mt-1.5 text-[12px] text-gray-500 leading-none">{helpText}</p>}
                {error && <p className={`mt-1.5 text-[12px] font-medium text-red-600 leading-none ${errorClassName}`} role="alert">{error}</p>}
            </div>
        );
    }
);

DatePicker.displayName = "DatePicker";
export default DatePicker;
