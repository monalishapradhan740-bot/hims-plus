import React, { useState, useRef, useEffect, useCallback } from "react";
import ReactDOM from "react-dom";
import { inputBase, inputNormal, inputError, inputDisabled } from "./inputStyles";
import type { Option } from "./form.types";
import { Search, ChevronDown, Loader2, X } from "lucide-react";

interface SearchableSelectProps {
    label?: string;
    value?: string | number;
    onChange: (value: string | number) => void;
    onSearch?: (term: string) => Promise<Option[]>;
    options?: Option[];
    error?: string;
    helpText?: string;
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;
    wrapperClassName?: string;
    labelClassName?: string;
    errorClassName?: string;
    id?: string;
    name?: string;
    debounceMs?: number;
}

const EMPTY_OPTIONS: Option[] = [];

const SearchableSelect: React.FC<SearchableSelectProps> = ({
    label, value, onChange, onSearch, options: staticOptions = EMPTY_OPTIONS, error, helpText,
    placeholder = "Search and select...", disabled = false, required = false,
    wrapperClassName = "", labelClassName = "", errorClassName = "", id, debounceMs = 500,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [displayOptions, setDisplayOptions] = useState<Option[]>(staticOptions);
    const [isLoading, setIsLoading] = useState(false);
    const [coords, setCoords] = useState({ top: 0, left: 0, width: 0 });

    const wrapperRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const containerClasses = [
        inputBase,
        error ? inputError : inputNormal,
        disabled ? inputDisabled : "cursor-pointer",
        "flex items-center justify-between gap-2"
    ].join(" ");

    const selectedOption = (onSearch ? [...displayOptions, ...staticOptions] : staticOptions)
        .find(opt => String(opt.value) === String(value));

    const updateCoords = useCallback(() => {
        if (wrapperRef.current) {
            const rect = wrapperRef.current.getBoundingClientRect();
            setCoords(prev => {
                const newTop = rect.bottom + window.scrollY;
                const newLeft = rect.left + window.scrollX;
                const newWidth = rect.width;
                if (prev.top === newTop && prev.left === newLeft && prev.width === newWidth) {
                    return prev;
                }
                return { top: newTop, left: newLeft, width: newWidth };
            });
        }
    }, []);

    const handleSearch = useCallback(async (term: string) => {
        if (!onSearch) {
            const filtered = staticOptions.filter(opt =>
                opt.label.toLowerCase().includes(term.toLowerCase())
            );
            setDisplayOptions(filtered);
            return;
        }

        setIsLoading(true);
        try {
            const results = await onSearch(term);
            const filtered = results.filter(opt =>
                opt.label.toLowerCase().includes(term.toLowerCase())
            );
            setDisplayOptions(filtered);
        } catch (error) {
            console.error("Search error:", error);
            setDisplayOptions([]);
        } finally {
            setIsLoading(false);
        }
    }, [onSearch, staticOptions]);

    useEffect(() => {
        if (!searchTerm) {
            setDisplayOptions(staticOptions);
        }
    }, [staticOptions, searchTerm]);

    useEffect(() => {
        if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);

        if (isOpen && searchTerm) {
            debounceTimerRef.current = setTimeout(() => {
                handleSearch(searchTerm);
            }, debounceMs);
        } else if (isOpen && !searchTerm) {
            setDisplayOptions(staticOptions);
        }

        return () => {
            if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
        };
    }, [searchTerm, handleSearch, debounceMs, isOpen, staticOptions]);

    useEffect(() => {
        if (isOpen) {
            updateCoords();
            window.addEventListener("scroll", updateCoords, true);
            window.addEventListener("resize", updateCoords);
        }
        return () => {
            window.removeEventListener("scroll", updateCoords, true);
            window.removeEventListener("resize", updateCoords);
        };
    }, [isOpen, updateCoords]);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const isInsidePortal = target.closest('[data-dropdown-portal]');
            if (wrapperRef.current && !wrapperRef.current.contains(target) && !isInsidePortal) {
                setIsOpen(false);
                setSearchTerm("");
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSelect = (option: Option) => {
        if (disabled) return;
        onChange(option.value);
        setIsOpen(false);
        setSearchTerm("");
    };

    const clearSelection = (e: React.MouseEvent) => {
        e.stopPropagation();
        onChange("");
        setSearchTerm("");
    };

    const dropdownPortal = isOpen && !disabled ? ReactDOM.createPortal(
        <div
            data-dropdown-portal
            className="fixed z-[9999] mt-1 bg-card-bg border border-card-border rounded-md shadow-xl overflow-hidden flex flex-col"
            style={{
                top: coords.top - window.scrollY,
                left: coords.left,
                width: coords.width,
                maxHeight: `calc(100vh - ${coords.top - window.scrollY + 16}px)`
            }}
        >
            <div className="p-2 border-b border-card-border bg-muted/5 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
                <div className="relative">
                    <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                        ref={inputRef}
                        type="text"
                        autoFocus
                        className="w-full pl-9 pr-4 py-1.5 text-[13px] bg-transparent border-none outline-none focus:ring-0 text-input-text placeholder:text-muted/60"
                        placeholder="Type to search..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    {isLoading && (
                        <Loader2 className="absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-primary animate-spin" />
                    )}
                </div>
            </div>
            <div className="max-h-60 overflow-auto py-1 flex-1">
                {displayOptions.length > 0 ? (
                    displayOptions.map((opt) => (
                        <div
                            key={String(opt.value)}
                            className={`px-3 py-1.5 text-[13px] cursor-pointer transition-colors ${String(opt.value) === String(value)
                                ? "bg-primary/10 text-primary font-medium"
                                : "text-card-text hover:bg-muted/10"
                                }`}
                            onClick={() => handleSelect(opt)}
                        >
                            {opt.label}
                        </div>
                    ))
                ) : (
                    <div className="px-3 py-4 text-center text-[13px] text-muted-foreground italic">
                        {isLoading ? "Searching..." : "No results found"}
                    </div>
                )}
            </div>
        </div>,
        document.body
    ) : null;

    return (
        <div className={wrapperClassName} id={id}>
            {label && (
                <label className={`block text-[13px] font-medium text-foreground mb-1.5 leading-none ${labelClassName}`}>
                    {label}{required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}
            <div ref={wrapperRef} className="relative">
                <div
                    className={containerClasses}
                    onClick={() => !disabled && setIsOpen(!isOpen)}
                >
                    <div className="flex-1 truncate text-[14px]">
                        {selectedOption ? (
                            <span className="text-input-text">{selectedOption.label}</span>
                        ) : (
                            <span className="text-muted-foreground">{placeholder}</span>
                        )}
                    </div>
                    <div className="flex items-center gap-1">
                        {value && !disabled && (
                            <X
                                className="h-3.5 w-3.5 text-muted-foreground hover:text-red-500 cursor-pointer"
                                onClick={clearSelection}
                            />
                        )}
                        <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                    </div>
                </div>
                {dropdownPortal}
            </div>
            {helpText && !error && <p className="mt-1.5 text-[12px] text-gray-500 leading-none">{helpText}</p>}
            {error && <p className={`mt-1.5 text-[12px] font-medium text-red-600 leading-none ${errorClassName}`}>{error}</p>}
        </div>
    );
};

export default SearchableSelect;
