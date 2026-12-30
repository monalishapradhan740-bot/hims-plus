import React, { useEffect, useMemo } from 'react';
import { useForm, useWatch, useFormContext, Controller, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { FormField, FormProps } from './form.types';
import Input from './Input';
import Select from './Select';
import TextArea from './TextArea';
import DatePicker from './DatePicker';
import TimePicker from './TimePicker';
import ProfileUpload from './ProfileUpload';
import MultiSelect from './MultiSelect';
import Checkbox from './Checkbox';
import RadioGroup from './RadioGroup';
import UploadFile from './UploadFile';
import SearchableSelect from './SearchableSelect';

export const generateZodSchema = (fields: FormField[]) => {
    const schemaShape: Record<string, any> = {};
    fields.forEach(field => {
        let fieldSchema: any = z.any();
        if (field.validation) {
            const { required, min, max, minLength, maxLength, pattern, email, message } = field.validation;
            const customMessage = message || `${field.label || field.name} is required`;

            if (field.type === 'number') {
                let numberSchema = z.number({ message: customMessage });
                if (min !== undefined) {
                    const parsedMin = typeof min === 'string' ? Number(min) : min;
                    if (!isNaN(parsedMin)) {
                        numberSchema = numberSchema.min(parsedMin, { message: customMessage });
                    }
                }
                if (max !== undefined) {
                    const parsedMax = typeof max === 'string' ? Number(max) : max;
                    if (!isNaN(parsedMax)) {
                        numberSchema = numberSchema.max(parsedMax, { message: customMessage });
                    }
                }

                fieldSchema = z.preprocess(
                    (val) => {
                        if (val === "" || val === null || val === undefined) return undefined;
                        const num = Number(val);
                        return isNaN(num) ? val : num;
                    },
                    required ? numberSchema : numberSchema.optional().nullable()
                );
            } else if (field.type === 'multiselect') {
                const arrSchema = z.array(z.union([z.string(), z.number()]));
                fieldSchema = required
                    ? arrSchema.min(1, { message: customMessage })
                    : arrSchema.optional();
            } else if (field.type === 'file' || field.type === 'profile-upload') {
                fieldSchema = required
                    ? z.any().refine((val) => val !== undefined && val !== null, { message: customMessage })
                    : z.any().optional();
            } else {
                fieldSchema = z.string({ message: customMessage });
                if (field.type === 'email' || email) {
                    fieldSchema = (fieldSchema as any).email({ message: message || "Invalid email address" });
                }
                if (field.type === 'url') {
                    fieldSchema = (fieldSchema as any).url({ message: message || "Invalid URL" });
                }

                if (minLength !== undefined) {
                    fieldSchema = (fieldSchema as any).min(minLength, {
                        message: message || (minLength === 1 ? customMessage : `${field.label || field.name} must be at least ${minLength} characters`)
                    });
                } else if (required) {
                    fieldSchema = (fieldSchema as any).min(1, { message: customMessage });
                }

                if (maxLength !== undefined) {
                    fieldSchema = (fieldSchema as any).max(maxLength, {
                        message: message || `${field.label || field.name} must be at most ${maxLength} characters`
                    });
                }
                if (pattern) {
                    fieldSchema = (fieldSchema as any).regex(new RegExp(pattern), { message: message || "Invalid format" });
                }

                if (!required) {
                    fieldSchema = fieldSchema.optional().or(z.literal(''));
                }
            }
        } else if (field.required) {
            const defaultMsg = `${field.label || field.name} is required`;
            fieldSchema = field.type === 'number'
                ? z.preprocess(
                    (val) => {
                        if (val === "" || val === null || val === undefined) return undefined;
                        const num = Number(val);
                        return isNaN(num) ? val : num;
                    },
                    z.number({ message: defaultMsg })
                )
                : z.string().min(1, { message: defaultMsg });
        } else {
            fieldSchema = z.any().optional();
        }
        schemaShape[field.name] = fieldSchema;
    });
    return z.object(schemaShape);
};

const FormGenerator: React.FC<FormProps> = ({
    fields, onSubmit, defaultValues, className = '', gridColumns = 1,
    children, validationSchema, onValuesChange, standalone = false, fieldPrefix,
    formId
}) => {
    const parentContext = useFormContext();
    const schema = useMemo(() => {
        try {
            return validationSchema || generateZodSchema(fields || []);
        } catch (e) {
            console.error("Schema generation failed:", e);
            return z.object({});
        }
    }, [fields, validationSchema]);

    const computedDefaultValues = useMemo(() => {
        const defaults: Record<string, any> = { ...defaultValues };
        (fields || []).forEach(field => {
            if (defaults[field.name] === undefined) {
                if (field.type === 'multiselect') {
                    defaults[field.name] = [];
                } else if (field.type === 'checkbox') {
                    defaults[field.name] = false;
                } else if (field.type === 'number') {
                    defaults[field.name] = undefined;
                } else {
                    defaults[field.name] = '';
                }
            }
        });
        return defaults;
    }, [fields, defaultValues]);

    const internalForm = useForm({
        defaultValues: computedDefaultValues,
        resolver: zodResolver(schema),
        mode: 'onChange',
    });

    const activeContext = (standalone && parentContext) ? parentContext : internalForm;
    const { register, handleSubmit, formState, reset, watch, setValue, control } = activeContext;
    const errors = formState?.errors || {};

    const allValues = useWatch({ control });
    const prevValuesRef = React.useRef<any>(defaultValues || {});
    const isInternalChangeRef = React.useRef(false);

    useEffect(() => {
        if (onValuesChange && allValues) {
            const curr = JSON.stringify(allValues);
            const prev = JSON.stringify(prevValuesRef.current);
            if (curr !== prev) {
                isInternalChangeRef.current = true;
                onValuesChange(allValues);
                prevValuesRef.current = allValues;
            }
        }
    }, [allValues]);

    const prevDefaultValuesRef = React.useRef<any>(defaultValues);
    useEffect(() => {
        if (defaultValues && reset) {
            const nextDefaultValuesStr = JSON.stringify(defaultValues);
            const prevDefaultValuesStr = JSON.stringify(prevDefaultValuesRef.current);


            if (isInternalChangeRef.current) {
                isInternalChangeRef.current = false;
                prevDefaultValuesRef.current = defaultValues;
                return;
            }


            const hasParentChanged = nextDefaultValuesStr !== prevDefaultValuesStr;

            if (hasParentChanged) {
                reset(defaultValues, { keepErrors: true });
                prevDefaultValuesRef.current = defaultValues;
                prevValuesRef.current = defaultValues;
            }
        }
    }, [defaultValues, reset]);

    const gridClass = gridColumns === 12 ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-12'
        : gridColumns === 6 ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6'
            : gridColumns === 5 ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5'
                : gridColumns === 4 ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4'
                    : gridColumns === 3 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                        : gridColumns === 2 ? 'grid-cols-1 sm:grid-cols-2'
                            : 'grid-cols-1';

    const renderField = (field: FormField) => {
        if (!field) return null;
        const fieldName = fieldPrefix ? `${fieldPrefix}.${field.name}` : field.name;


        const colSpanMap: Record<number, string> = gridColumns === 12 ? {
            1: "col-span-12 md:col-span-1",
            2: "col-span-12 sm:col-span-4 md:col-span-2",
            3: "col-span-12 sm:col-span-6 md:col-span-3",
            4: "col-span-12 sm:col-span-6 md:col-span-4",
            5: "col-span-12 sm:col-span-8 md:col-span-5",
            6: "col-span-12 sm:col-span-6",
            12: "col-span-12"
        } : {
            1: "col-span-1",
            2: "col-span-2 sm:col-span-1 lg:col-span-2",
            3: "col-span-3 sm:col-span-2 lg:col-span-3",
            4: "col-span-4 sm:col-span-2 lg:col-span-4",
            5: "col-span-5 sm:col-span-3 lg:col-span-5",
            6: "col-span-6 sm:col-span-3 lg:col-span-6",
            12: "col-span-12"
        };
        const colSpanClass = field.gridColumn ? colSpanMap[field.gridColumn] || "" : "";

        const rowSpanMap: Record<number, string> = {
            1: "row-span-1",
            2: "row-span-2",
            3: "row-span-3",
            4: "row-span-4",
            5: "row-span-5",
            6: "row-span-6"
        };
        const rowSpanClass = field.rowSpan ? rowSpanMap[field.rowSpan] || "" : "";

        const commonProps = {
            label: field.label, error: (errors as any)[fieldName]?.message || (errors as any)[field.name]?.message,
            helpText: field.helpText, disabled: field.disabled,
            required: field.required || field.validation?.required,
            wrapperClassName: `${colSpanClass} ${rowSpanClass} ${field.wrapperClassName || ""}`, labelClassName: field.labelClassName,
            errorClassName: field.errorClassName, id: fieldName, name: fieldName,
            placeholder: field.placeholder, className: field.className, readOnly: field.readOnly,
        };
        const fieldValue = watch ? watch(fieldName as any) : undefined;


        if (field.render) {
            return (
                <Controller
                    key={field.name}
                    name={fieldName as any}
                    control={control}
                    render={({ field: ctrl, fieldState }) => (
                        <>{field.render!(ctrl.value, ctrl.onChange, fieldState.error?.message)}</>
                    )}
                />
            );
        }

        switch (field.type) {
            case 'textarea':
                return <TextArea key={field.name} {...commonProps} rows={field.rows} maxLength={field.maxLength} {...register(fieldName)} />;
            case 'select':
                return <Select key={field.name} {...commonProps} options={field.options || []} multiple={field.multiple} {...register(fieldName)} />;
            case 'async-search':
                return (
                    <Controller
                        key={field.name}
                        name={fieldName as any}
                        control={control}
                        render={({ field: ctrl, fieldState }) => (
                            <SearchableSelect
                                {...commonProps}
                                value={ctrl.value}
                                onChange={ctrl.onChange}
                                onSearch={field.onSearch}
                                options={field.options}
                                error={fieldState.error?.message}
                            />
                        )}
                    />
                );
            case 'multiselect':
                return <MultiSelect key={field.name} {...commonProps} options={field.options || []} value={(fieldValue as (string | number)[]) || []} onChange={(values) => setValue(fieldName, values, { shouldValidate: true })} maxSelected={field.maxLength} />;
            case 'radio-group':
                return <RadioGroup key={field.name} {...commonProps} options={field.options || []} {...register(fieldName)} />;
            case 'checkbox':
                return <Checkbox key={field.name} {...commonProps} label={field.label || ''} {...register(fieldName)} />;
            case 'date': case 'datetime-local': case 'month': case 'week':
                return (
                    <Controller
                        key={field.name}
                        name={fieldName as any}
                        control={control}
                        render={({ field: ctrl, fieldState }) => (
                            <DatePicker
                                {...commonProps}
                                type={field.type}
                                value={ctrl.value ?? ''}
                                onChange={(e) => ctrl.onChange(e.target.value)}
                                onBlur={ctrl.onBlur}
                                error={fieldState.error?.message}
                                minDate={field.minDate}
                                maxDate={field.maxDate}
                            />
                        )}
                    />
                );
            case 'time':
                return (
                    <Controller
                        key={field.name}
                        name={fieldName as any}
                        control={control}
                        render={({ field: ctrl, fieldState }) => (
                            <TimePicker
                                {...commonProps}
                                value={ctrl.value ?? ''}
                                onChange={ctrl.onChange}
                                onBlur={ctrl.onBlur}
                                error={fieldState.error?.message}
                            />
                        )}
                    />
                );
            case 'profile-upload':
                return (
                    <Controller
                        key={field.name}
                        name={fieldName as any}
                        control={control}
                        render={({ field: ctrl, fieldState }) => (
                            <ProfileUpload
                                {...commonProps}
                                value={ctrl.value}
                                onChange={ctrl.onChange}
                                error={fieldState.error?.message}
                            />
                        )}
                    />
                );
            case 'file':
                return <UploadFile key={field.name} {...commonProps} value={fieldValue as any} onChange={(file) => setValue(fieldName, file, { shouldValidate: true })} accept={field.accept || ".pdf"} />;
            default:
                if (field.type === 'tel') {
                    return (
                        <Controller
                            key={field.name}
                            name={fieldName as any}
                            control={control}
                            render={({ field: ctrl }) => (
                                <Input
                                    {...commonProps}
                                    type="tel"
                                    maxLength={field.maxLength || 10}
                                    value={ctrl.value ?? ''}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                        const cleaned = e.target.value.replace(/\D/g, '').slice(0, field.maxLength || 10);
                                        ctrl.onChange(cleaned);
                                    }}
                                    onBlur={ctrl.onBlur}
                                />
                            )}
                        />
                    );
                }
                return <Input key={field.name} {...commonProps} type={field.type || 'text'} min={field.min} max={field.max} step={field.step} pattern={field.pattern} autoComplete={field.autoComplete} {...register(fieldName)} />;
        }
    };

    if (standalone) {
        return (
            <FormProvider {...activeContext}>
                <div className={`grid ${gridClass} gap-4 ${className}`}>{(fields || []).map(renderField)}</div>
            </FormProvider>
        );
    }

    return (
        <form id={formId} onSubmit={handleSubmit ? handleSubmit((data) => onSubmit?.(data)) : undefined} onReset={(e) => { e.preventDefault(); reset?.(); }} className={className} noValidate>
            <FormProvider {...activeContext}>
                <div className={`grid ${gridClass} gap-4`}>
                    {(fields || []).map(renderField)}
                    {children}
                </div>
            </FormProvider>
        </form>
    );
};

export default FormGenerator;
