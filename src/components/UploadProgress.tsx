import { UploadCloud } from 'lucide-react';
import { cn } from '../lib/utils';
import { formatFileSize } from '../utils/fileValidation';

export interface UploadProgressProps {
    progress: number;
    file: File;
    onCancel?: () => void;
}

export function UploadProgress({ progress, file, onCancel }: UploadProgressProps) {
    const displayProgress = Math.max(0, Math.min(100, progress));

    return (
        <div className="w-full max-w-lg mx-auto">
            <div className="animate-fade-in rounded-2xl border border-slate-200 bg-white p-6 shadow-lg text-center">
                <div className="mb-4 flex justify-center">
                    <UploadCloud className="h-8 w-8 text-blue-500" />
                </div>

                <h2 className="text-lg font-semibold text-slate-800">
                    Uploading...
                </h2>
                <p className="mt-1 break-all text-sm text-slate-500">
                    {file.name}
                </p>

                {/* Progress bar */}
                <div className="my-5 flex items-center gap-3">
                    <div className="relative h-3 w-full overflow-hidden rounded-full bg-slate-200">
                        <div
                            className={cn(
                                'absolute inset-y-0 left-0 h-full rounded-full bg-blue-600 transition-all duration-200 ease-out'
                            )}
                            style={{ width: `${displayProgress}%` }}
                        />
                    </div>
                    <span className="w-10 shrink-0 text-right text-sm font-bold text-slate-800">
                        {displayProgress}%
                    </span>
                </div>

                <p className="text-xs text-slate-400">
                    {formatFileSize(file.size)} · uploading to server
                </p>

                {onCancel && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="mt-3 text-sm font-medium text-slate-500 hover:text-slate-700 focus:outline-none focus-visible:underline"
                    >
                        Cancel Upload
                    </button>
                )}
            </div>
        </div>
    );
}
