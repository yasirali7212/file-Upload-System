export type FileType = 'image' | 'pdf' | 'unknown';

export const ALLOWED_EXTENSIONS: readonly string[] = [
    'jpg',
    'jpeg',
    'png',
    'webp',
    'pdf',
];

export const ALLOWED_MIME_TYPES: readonly string[] = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
    'application/pdf',
];

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

export interface ValidationResult {
    valid: boolean;
    error?: string;
}

/**
 * Extract the lowercase file extension (without the dot).
 * Returns an empty string when there is no extension.
 */
export function getFileExtension(name: string): string {
    const parts = name.split('.');
    if (parts.length < 2) return '';
    return parts.pop()!.toLowerCase();
}

/**
 * Determine a high-level file category from the extension.
 */
export function getFileType(file: File): FileType {
    const ext = getFileExtension(file.name);
    if (['jpg', 'jpeg', 'png', 'webp'].includes(ext)) return 'image';
    if (ext === 'pdf') return 'pdf';
    return 'unknown';
}

/**
 * Validate a file on the client side.
 * Checks for presence, emptiness, size, and extension.
 */
export function validateFile(file: File | null | undefined): ValidationResult {
    if (!file) {
        return { valid: false, error: 'No file selected.' };
    }
    if (file.size === 0) {
        return { valid: false, error: 'The selected file is empty.' };
    }
    if (file.size > MAX_FILE_SIZE) {
        return { valid: false, error: 'File size exceeds the 10 MB limit.' };
    }
    const ext = getFileExtension(file.name);
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
        return {
            valid: false,
            error:
                'Unsupported file type. Please upload JPG, PNG, WEBP, or PDF.',
        };
    }
    return { valid: true };
}

/**
 * Format a byte count into a human-readable string (e.g. "2.4 MB").
 */
export function formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    const value = bytes / Math.pow(k, i);
    return `${parseFloat(value.toFixed(1))} ${sizes[i]}`;
}
