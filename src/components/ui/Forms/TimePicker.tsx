import { forwardRef } from "react";
import { TimePicker as AntdTimePicker } from "antd";
import dayjs from "dayjs";

interface TimePickerProps {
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
    onChange?: (val: string | null) => void;
    name?: string;
    id?: string;
    onBlur?: () => void;
}

const TimePicker = forwardRef<any, TimePickerProps>(
    ({ label, error, helpText, wrapperClassName = "", labelClassName = "", errorClassName = "", disabled, required, id, value, onChange, placeholder = "hh:mm aa", name, onBlur }, ref) => {
        const inputId = id || `timepicker-${name || "field"}`;


        const selectedValue = value ? dayjs(`2000-01-01T${value}`) : null;

        const handleTimeChange = (time: dayjs.Dayjs | null) => {
            const formatted = time ? time.format("HH:mm") : null;
            onChange?.(formatted);
        };

        return (
            <div className={wrapperClassName}>

                <style dangerouslySetInnerHTML={{
                    __html: `
                    .antd-custom-timepicker {
                        width: 100% !important;
                        height: 38px !important;
                        border-radius: 6px !important;
                        font-family: inherit !important;
                        font-size: 14px !important;
                    }


                `}} />

                {label && (
                    <label htmlFor={inputId} className={`block text-[13px] font-medium text-foreground mb-1.5 leading-none ${labelClassName}`}>
                        {label}{required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                )}
                <div className="relative">
                    <AntdTimePicker
                        ref={ref}
                        id={inputId}
                        value={selectedValue}
                        onChange={handleTimeChange}
                        disabled={disabled}
                        onBlur={onBlur}
                        placeholder={placeholder}
                        format="hh:mm a"
                        use12Hours
                        status={error ? "error" : undefined}
                        className="antd-custom-timepicker"
                    />
                </div>
                {helpText && !error && <p className="mt-1.5 text-[12px] text-gray-500 leading-none">{helpText}</p>}
                {error && <p className={`mt-1.5 text-[12px] font-medium text-red-600 leading-none ${errorClassName}`} role="alert">{error}</p>}
            </div>
        );
    }
);

TimePicker.displayName = "TimePicker";
export default TimePicker;
