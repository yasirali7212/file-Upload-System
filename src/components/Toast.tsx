import { AlertCircle, CheckCircle, Info, X } from 'lucide-react';
import { cn } from '../lib/utils';
import type { Toast as ToastData, ToastType } from '../hooks/useToast';

const ICONS: Record<ToastType, JSX.Element> = {
    error: <AlertCircle className="h-5 w-5 shrink-0 text-red-500" />,
    success: <CheckCircle className="h-5 w-5 shrink-0 text-green-500" />,
    info: <Info className="h-5 w-5 shrink-0 text-blue-500" />,
};

const VARIANT_CLASSES: Record<ToastType, string> = {
    error: 'border-red-200 bg-red-50 text-red-700',
    success: 'border-green-200 bg-green-50 text-green-700',
    info: 'border-blue-200 bg-blue-50 text-blue-700',
};

interface ToastProps {
    toast: ToastData;
    onRemove: (id: number) => void;
}

export function Toast({ toast, onRemove }: ToastProps) {
    return (
        <div
            className={cn(
                'flex items-center gap-3 rounded-lg border px-4 py-3 text-sm font-medium shadow-lg animate-fade-in',
                VARIANT_CLASSES[toast.type]
            )}
            role="alert"
            aria-live={toast.type === 'error' ? 'assertive' : 'polite'}
        >
            {ICONS[toast.type]}
            <span className="flex-1">{toast.message}</span>
            <button
                type="button"
                onClick={() => onRemove(toast.id)}
                aria-label="Close notification"
                className="rounded p-1 text-current opacity-60 hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-current"
            >
                <X className="h-4 w-4" />
            </button>
        </div>
    );
}

interface ToastContainerProps {
    toasts: ToastData[];
    onRemove: (id: number) => void;
}

export function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
    return (
        <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 w-full max-w-sm">
            {toasts.map((t) => (
                <Toast key={t.id} toast={t} onRemove={onRemove} />
            ))}
        </div>
    );
}
