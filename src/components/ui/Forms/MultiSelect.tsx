import React, { useState, useRef, useEffect } from "react";
import { Search, ChevronDown } from "lucide-react";
import { inputBase, inputNormal, inputError, inputDisabled } from "./inputStyles";
import type { Option } from "./form.types";

interface MultiSelectProps {
    label?: string;
    options: Option[];
    value: (string | number)[];
    onChange: (values: (string | number)[]) => void;
    error?: string;
    helpText?: string;
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;
    maxSelected?: number;
    wrapperClassName?: string;
    labelClassName?: string;
    errorClassName?: string;
    id?: string;
    name?: string;
}

const MultiSelect: React.FC<MultiSelectProps> = ({
    label, options, value = [], onChange, error, helpText,
    placeholder = "Select options...", disabled = false, required = false,
    maxSelected, wrapperClassName = "", labelClassName = "", errorClassName = "", id,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [dropdownPosition, setDropdownPosition] = useState<{ top: number, left: number, width: number } | null>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const containerClasses = [
        inputBase, 
        error ? inputError : inputNormal, 
        disabled ? inputDisabled : "cursor-pointer hover:bg-card-bg/80", 
        "flex justify-between items-center"
    ].join(" ");
    
    const filteredOptions = options.filter((opt) => opt.label.toLowerCase().includes(searchTerm.toLowerCase()));
    const selectedOptions = options.filter((opt) => value.includes(opt.value));

    const handleSelect = (val: string | number) => {
        if (disabled) return;
        if (value.includes(val)) {
            onChange(value.filter((v) => v !== val));
        } else {
            if (maxSelected && value.length >= maxSelected) return;
            onChange([...value, val]);
        }
    };

    const handleSelectAll = () => {
        if (disabled) return;
        const allFilteredValues = filteredOptions.map(opt => opt.value);
        const isAllSelected = allFilteredValues.length > 0 && allFilteredValues.every(val => value.includes(val));
        
        if (isAllSelected) {
            onChange(value.filter(v => !allFilteredValues.includes(v)));
        } else {
            let newValues = [...value];
            for (const val of allFilteredValues) {
                if (!newValues.includes(val)) {
                    if (maxSelected && newValues.length >= maxSelected) break;
                    newValues.push(val);
                }
            }
            onChange(newValues);
        }
    };

    useEffect(() => {
        const updatePosition = () => {
            if (isOpen && wrapperRef.current) {
                const rect = wrapperRef.current.getBoundingClientRect();
                setDropdownPosition({
                    top: rect.bottom + window.scrollY,
                    left: rect.left + window.scrollX,
                    width: rect.width
                });
            } else {
                setDropdownPosition(null);
            }
        };

        updatePosition();
        window.addEventListener("resize", updatePosition);
        window.addEventListener("scroll", updatePosition);

        const handleClickOutside = (e: MouseEvent) => {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) setIsOpen(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        
        return () => {
            window.removeEventListener("resize", updatePosition);
            window.removeEventListener("scroll", updatePosition);
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen]);

    useEffect(() => { 
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 50);
        } else {
            setSearchTerm("");
        }
    }, [isOpen]);

    const renderSelection = () => {
        if (selectedOptions.length === 0) return <span className="text-muted-foreground">{placeholder}</span>;
        if (selectedOptions.length === 1) return <span className="text-input-text font-medium truncate">{selectedOptions[0].label}</span>;
        return <span className="text-input-text font-medium">{selectedOptions.length} items selected</span>;
    };

    return (
        <div className={wrapperClassName} ref={wrapperRef}>
            {label && (
                <label htmlFor={id} className={`block text-sm font-medium text-foreground mb-1 ${labelClassName}`}>
                    {label}{required && <span className="text-red-500 ml-1">*</span>}
                    {maxSelected && <span className="ml-2 text-xs text-muted-foreground">(Max {maxSelected})</span>}
                </label>
            )}
            
            <div className="relative">
                <div 
                    className={containerClasses} 
                    onClick={() => !disabled && setIsOpen(!isOpen)}
                >
                    <div className="flex-1 overflow-hidden min-h-[20px] flex items-center text-sm">
                        {renderSelection()}
                    </div>
                    <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </div>

                {isOpen && !disabled && dropdownPosition && (
                    <div 
                        className="fixed z-[9999] mt-1 bg-card-bg border border-card-border rounded-md shadow-lg max-h-72 overflow-hidden flex flex-col"
                        style={{ top: dropdownPosition.top, left: dropdownPosition.left, width: dropdownPosition.width }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center px-3 py-2.5 border-b border-card-border bg-card-bg z-10">
                            <Search className="w-4 h-4 text-muted-foreground mr-2 shrink-0" />
                            <input
                                ref={inputRef}
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Search..."
                                className="flex-1 bg-transparent outline-none text-sm text-input-text placeholder:text-muted-foreground"
                            />
                        </div>

                        <div className="overflow-y-auto flex-1 py-1">
                            {filteredOptions.length > 0 && (
                                <div 
                                    className="px-3 py-2 text-sm flex items-center gap-2 cursor-pointer hover:bg-muted/10 text-card-text font-semibold border-b border-card-border/50 pb-2 mb-1" 
                                    onClick={handleSelectAll}
                                >
                                    <input 
                                        type="checkbox" 
                                        checked={filteredOptions.every(opt => value.includes(opt.value))} 
                                        readOnly 
                                        className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer pointer-events-none" 
                                    />
                                    <span>Select All</span>
                                </div>
                            )}

                            {filteredOptions.length ? filteredOptions.map((opt) => {
                                const isSelected = value.includes(opt.value);
                                return (
                                    <div 
                                        key={String(opt.value)} 
                                        className="px-3 py-2 text-sm flex items-center gap-2 cursor-pointer hover:bg-muted/10 text-card-text" 
                                        onClick={() => handleSelect(opt.value)}
                                    >
                                        <input 
                                            type="checkbox" 
                                            checked={isSelected} 
                                            readOnly 
                                            className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer pointer-events-none shrink-0" 
                                        />
                                        <span className="truncate">{opt.label}</span>
                                    </div>
                                );
                            }) : (
                                <div className="px-3 py-4 text-center text-sm text-muted-foreground">
                                    No options found
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
            
            {helpText && !error && <p className="mt-1 text-xs text-gray-500">{helpText}</p>}
            {error && <p className={`mt-1 text-sm text-red-600 ${errorClassName}`}>{error}</p>}
        </div>
    );
};

export default MultiSelect;
