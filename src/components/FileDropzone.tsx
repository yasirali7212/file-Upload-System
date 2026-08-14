import { useRef, useState } from 'react';
import type { DragEvent, KeyboardEvent } from 'react';
import { UploadCloud } from 'lucide-react';
import { cn } from '../lib/utils';

export interface FileDropzoneProps {
    onFileSelect: (file: File) => void;
    error?: string | null;
    disabled?: boolean;
}

export function FileDropzone({
    onFileSelect,
    error,
    disabled = false,
}: FileDropzoneProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isDragOver, setIsDragOver] = useState(false);

    const openFileDialog = () => {
        if (disabled) return;
        fileInputRef.current?.click();
    };

    const handleFiles = (files: FileList | null) => {
        if (!files || files.length === 0 || disabled) return;
        onFileSelect(files[0]);
    };

    const handleDrop = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        if (disabled) return;
        setIsDragOver(false);
        const file = e.dataTransfer.files?.[0];
        if (file) {
            onFileSelect(file);
        }
    };

    const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        if (!disabled) setIsDragOver(true);
    };

    const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
        if ((e.key === 'Enter' || e.key === ' ') && !disabled) {
            e.preventDefault();
            openFileDialog();
        }
    };

    return (
        <div className="w-full max-w-lg mx-auto">
            <div
                className={cn(
                    'relative flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed bg-white p-10 text-center shadow-lg transition-all duration-300',
                    disabled
                        ? 'pointer-events-none opacity-50'
                        : 'cursor-pointer hover:border-slate-300 hover:shadow-xl',
                    isDragOver && !disabled
                        ? 'border-blue-400 bg-blue-50 scale-[1.02]'
                        : 'border-slate-200'
                )}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={openFileDialog}
                onKeyDown={handleKeyDown}
                role="button"
                tabIndex={disabled ? -1 : 0}
                aria-label="File upload drop zone. Click or press Enter to browse files."
                aria-disabled={disabled}
            >
                {/* Drag-over accent border */}
                <div
                    className={cn(
                        'absolute inset-0 rounded-2xl border-2 border-blue-400 opacity-0 transition-opacity duration-200',
                        isDragOver && !disabled && 'opacity-100'
                    )}
                    aria-hidden="true"
                />

                <div
                    className={cn(
                        'relative transition-transform duration-300',
                        isDragOver && !disabled && 'scale-110'
                    )}
                >
                    <UploadCloud
                        className={cn(
                            'h-14 w-14 transition-colors duration-300',
                            isDragOver && !disabled
                                ? 'text-blue-500'
                                : 'text-slate-400'
                        )}
                        aria-hidden="true"
                    />
                </div>

                <h2 className="text-xl font-semibold text-slate-800">
                    Upload your file
                </h2>
                <p className="text-sm text-slate-500">
                    Drag & drop your file here or browse from your device
                </p>

                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        openFileDialog();
                    }}
                    disabled={disabled}
                    className={cn(
                        'rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition-colors duration-200',
                        'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
                        !disabled && 'hover:bg-blue-700'
                    )}
                >
                    Browse Files
                </button>

                <p className="text-xs font-medium text-slate-400">
                    JPG • PNG • WEBP • PDF
                </p>
                <p className="text-xs text-slate-400">
                    Maximum file size: 10 MB
                </p>

                {/* Hidden, accessible file input (keyboard + screen reader fallback) */}
                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/jpg,image/png,image/webp,application/pdf"
                    onChange={(e) => {
                        handleFiles(e.target.files);
                        e.target.value = '';
                    }}
                    disabled={disabled}
                    className="sr-only"
                    aria-label="Select a file to upload"
                />
            </div>

            {/* Inline error message */}
            {error && (
                <div
                    role="alert"
                    className="mt-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 animate-fade-in"
                >
                    {error}
                </div>
            )}
        </div>
    );
}
