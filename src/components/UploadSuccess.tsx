import { CheckCircle, Download, Eye, FileText } from 'lucide-react';
import { cn } from '../lib/utils';
import {
    getFileExtension,
    formatFileSize,
} from '../utils/fileValidation';
import type { UploadedFile } from '../types/upload';

export interface UploadSuccessProps {
    uploadedFile: UploadedFile;
    onUploadAnother: () => void;
}

export function UploadSuccess({
    uploadedFile,
    onUploadAnother,
}: UploadSuccessProps) {
    const ext = getFileExtension(uploadedFile.name).toUpperCase() || 'FILE';
    const extLower = getFileExtension(uploadedFile.name) || '';
    const isImage =
        uploadedFile.type.startsWith('image/') ||
        ['jpg', 'jpeg', 'png', 'webp'].includes(extLower);
    const isPdf =
        uploadedFile.type === 'application/pdf' || extLower === 'pdf';
    const typeLabel = uploadedFile.type || `${ext} file`;

    return (
        <div className="w-full max-w-lg mx-auto">
            <div className="animate-fade-in rounded-2xl border border-slate-200 bg-white p-6 shadow-lg text-center">
                {/* Success indicator */}
                <div className="flex justify-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
                        <CheckCircle className="h-8 w-8 text-green-500" />
                    </div>
                </div>
                <h2 className="mt-3 text-xl font-semibold text-slate-800">
                    Upload successful
                </h2>

                {/* Uploaded file preview rendered FROM THE BACKEND URL */}
                <div className="my-5 flex justify-center">
                    {isImage ? (
                        <img
                            src={uploadedFile.url}
                            alt={uploadedFile.name}
                            className="max-h-44 max-w-full rounded-lg object-contain shadow"
                            loading="lazy"
                        />
                    ) : isPdf ? (
                        <div className="relative flex h-44 w-full max-w-xs items-center justify-center rounded-lg border-2 border-dashed border-slate-200 bg-slate-50">
                            <FileText className="h-14 w-14 text-red-400" />
                        </div>
                    ) : (
                        <div className="flex h-44 w-full max-w-xs items-center justify-center rounded-lg border-2 border-dashed border-slate-200">
                            <FileText className="h-14 w-14 text-slate-400" />
                        </div>
                    )}
                </div>

                {/* File metadata */}
                <div className="space-y-1.5">
                    <p className="font-medium text-slate-700 break-all">
                        {uploadedFile.name}
                    </p>
                    <p className="text-sm text-slate-500">
                        {ext} • {formatFileSize(uploadedFile.size)} • {typeLabel}
                    </p>
                    <p className="flex items-center justify-center gap-1 text-xs text-green-600">
                        <CheckCircle className="h-3 w-3" />
                        Uploaded successfully
                    </p>
                </div>

                {/* Action buttons */}
                <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
                    <a
                        href={uploadedFile.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                            'flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition-colors',
                            'focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400',
                            'hover:bg-slate-50'
                        )}
                    >
                        <Eye className="h-4 w-4" />
                        View File
                    </a>
                    <a
                        href={uploadedFile.url}
                        download={uploadedFile.name}
                        className={cn(
                            'flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors',
                            'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
                            'hover:bg-blue-700'
                        )}
                    >
                        <Download className="h-4 w-4" />
                        Download
                    </a>
                </div>

                {/* Upload another file */}
                <button
                    type="button"
                    onClick={onUploadAnother}
                    className={cn(
                        'mt-4 w-full rounded-xl border border-slate-200 py-2 text-sm font-medium text-slate-700 transition-colors',
                        'focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400',
                        'hover:bg-slate-50'
                    )}
                >
                    Upload Another
                </button>
            </div>
        </div>
    );
}
