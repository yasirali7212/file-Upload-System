import { FileText, Upload, X } from 'lucide-react';
import { cn } from '../lib/utils';
import {
    getFileType,
    getFileExtension,
    formatFileSize,
} from '../utils/fileValidation';

export interface FilePreviewProps {
    file: File;
    previewUrl: string;
    onUpload: () => void;
    onRemove: () => void;
    uploading?: boolean;
}

export function FilePreview({
    file,
    previewUrl,
    onUpload,
    onRemove,
    uploading = false,
}: FilePreviewProps) {
    const type = getFileType(file);
    const isImage = type === 'image';
    const ext = getFileExtension(file.name).toUpperCase() || 'FILE';
    const typeLabel = file.type || `${ext} file`;

    return (
        <div className="w-full max-w-lg mx-auto">
            <div className="animate-fade-in rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
                {/* Preview image / document icon */}
                <div className="relative mb-4 flex justify-center">
                    {isImage ? (
                        <img
                            src={previewUrl}
                            alt={`Preview of ${file.name}`}
                            className="max-h-48 max-w-full rounded-lg object-contain shadow"
                            loading="lazy"
                        />
                    ) : (
                        <div className="flex h-48 w-full max-w-xs items-center justify-center rounded-lg border-2 border-dashed border-slate-200">
                            <FileText className="h-16 w-16 text-slate-400" />
                        </div>
                    )}
                    <button
                        type="button"
                        onClick={onRemove}
                        disabled={uploading}
                        aria-label="Remove file"
                        className={cn(
                            'absolute -top-2 -right-2 rounded-full bg-slate-100 p-1 text-slate-600 opacity-80 transition-colors hover:bg-slate-200 hover:text-slate-800',
                            'focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400',
                            uploading && 'cursor-not-allowed opacity-40'
                        )}
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                {/* File metadata */}
                <div className="space-y-1.5 text-center">
                    <p className="font-medium text-slate-700 break-all">
                        {file.name}
                    </p>
                    <p className="text-sm text-slate-500">
                        {ext} • {formatFileSize(file.size)} • {typeLabel}
                    </p>
                </div>

                {/* Upload action */}
                <button
                    type="button"
                    onClick={onUpload}
                    disabled={uploading}
                    className={cn(
                        'mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white transition-colors duration-200',
                        'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
                        !uploading && 'hover:bg-blue-700'
                    )}
                >
                    {uploading ? (
                        <span className="flex items-center gap-2">
                            <svg
                                className="-ml-1 h-4 w-4 animate-spin"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                />
                                <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                                />
                            </svg>
                            Uploading...
                        </span>
                    ) : (
                        <span className="flex items-center gap-2">
                            <Upload className="h-4 w-4" />
                            Upload File
                        </span>
                    )}
                </button>
            </div>
        </div>
    );
}
