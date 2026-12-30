import React, { useState, useEffect, useRef } from "react";
import { Upload, X } from "lucide-react";

interface ProfileUploadProps {
    label?: string;
    value?: File | string | null;
    onChange: (file: File | null) => void;
    error?: string;
    disabled?: boolean;
    required?: boolean;
    wrapperClassName?: string;
    labelClassName?: string;
    errorClassName?: string;
    id?: string;
}

const ProfileUpload: React.FC<ProfileUploadProps> = ({
    label, value, onChange, error, disabled, required,
    wrapperClassName = "", labelClassName = "", errorClassName = "",
}) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    useEffect(() => {
        if (!value) {
            setPreviewUrl(null);
            return;
        }
        if (typeof value === "string") {
            setPreviewUrl(value);
            return;
        }


        if (value && typeof value === "object") {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewUrl(reader.result as string);
            };
            try {
                reader.readAsDataURL(value as any);
            } catch (err) {
                console.error("FileReader failed to read file object:", err);
                setPreviewUrl(null);
            }
        }
    }, [value]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        onChange(file);
    };

    const handleClear = (e: React.MouseEvent) => {
        e.stopPropagation();
        onChange(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    return (
        <div className={`flex flex-col items-center justify-center ${wrapperClassName}`}>
            {label && (
                <label className={`block text-[13px] font-medium text-foreground mb-1.5 leading-none self-start ${labelClassName}`}>
                    {label}{required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}
            <div
                onClick={() => !disabled && fileInputRef.current?.click()}
                className={`w-[110px] h-[110px] rounded-full border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all relative overflow-hidden group select-none ${error
                    ? "border-red-500 bg-red-50/10 hover:bg-red-50/20"
                    : "border-muted-foreground/30 hover:border-primary bg-muted/5 hover:bg-muted/10"
                    } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept="image/*"
                    disabled={disabled}
                    onChange={handleFileChange}
                />

                {previewUrl ? (
                    <div className="w-full h-full relative">
                        <img src={previewUrl} alt="Avatar Preview" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-white text-[10px] font-semibold">Change</span>
                        </div>
                        {!disabled && (
                            <button
                                type="button"
                                onClick={handleClear}
                                className="absolute top-1 right-1 bg-black/60 hover:bg-red-500 text-white rounded-full p-1 transition-colors z-10"
                            >
                                <X size={10} />
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center p-2 text-center text-muted-foreground group-hover:text-primary">
                        <Upload size={18} className="mb-1 transition-transform group-hover:-translate-y-0.5" />
                        <span className="text-[10px] font-semibold leading-tight">Upload</span>
                    </div>
                )}
            </div>
            {error && <p className={`mt-1.5 text-[11px] font-medium text-red-600 leading-none ${errorClassName}`} role="alert">{error}</p>}
        </div>
    );
};

export default ProfileUpload;
