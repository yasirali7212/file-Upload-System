import { useCallback, useRef, useState } from 'react';

export type ToastType = 'error' | 'success' | 'info';

export interface Toast {
    id: number;
    type: ToastType;
    message: string;
}

/**
 * A small toast hook that manages a stack of notifications.
 * Each toast auto-dismisses after `duration` milliseconds.
 */
export function useToast() {
    const [toasts, setToasts] = useState<Toast[]>([]);
    const countRef = useRef(0);

    const removeToast = useCallback((id: number) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    const addToast = useCallback(
        (type: ToastType, message: string, duration = 5000) => {
            const id = ++countRef.current;
            setToasts((prev) => [...prev, { id, type, message }]);
            setTimeout(() => removeToast(id), duration);
        },
        [removeToast]
    );

    return { toasts, addToast, removeToast };
}
