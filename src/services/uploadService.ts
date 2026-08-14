import axios from 'axios';
import type { UploadedFile } from '../types/upload';

export interface UploadResponse {
    success: boolean;
    message: string;
    file: UploadedFile;
}

/**
 * Base URL for the API.
 * - Empty string (default) => requests use relative paths, which Vite proxies
 *   to the backend during development.
 * - Set VITE_API_URL in .env / .env.local for production deployments where the
 *   backend lives on a different origin.
 */
const API_BASE = import.meta.env.VITE_API_URL || '';

/**
 * Upload a single file to the backend with REAL progress tracking via Axios.
 *
 * @param file      - The validated File object to upload.
 * @param onProgress - Called repeatedly with an integer 0–100 percent value.
 * @param signal    - Optional AbortSignal for cancellation support.
 */
export function uploadFile(
    file: File,
    onProgress: (percent: number) => void,
    signal?: AbortSignal
): Promise<UploadResponse> {
    const formData = new FormData();
    formData.append('file', file);

    return axios
        .post<UploadResponse>(`${API_BASE}/api/upload`, formData, {
            // Let the browser set Content-Type with the correct multipart
            // boundary automatically (do NOT hard-code it).
            headers: {},
            onUploadProgress: (progressEvent: ProgressEvent) => {
                if (progressEvent.total && progressEvent.total > 0) {
                    const percent = Math.round(
                        (progressEvent.loaded * 100) / progressEvent.total
                    );
                    onProgress(percent);
                }
            },
            signal,
        })
        .then((response) => response.data);
}

/**
 * Translate an unknown error (Axios error, network failure, cancellation, etc.)
 * into a user-friendly message.
 */
export function getErrorMessage(error: unknown): string {
    if (axios.isAxiosError(error)) {
        // Upload was cancelled via AbortController.
        if (
            error.code === 'ERR_CANCELED' ||
            error.name === 'CanceledError' ||
            error.name === 'AbortError'
        ) {
            return 'Upload was cancelled.';
        }
        // Network-level failure (server down, DNS, CORS, etc.)
        if (
            error.code === 'ERR_NETWORK' ||
            error.code === 'ECONNABORTED' ||
            error.code === 'ENOTFOUND'
        ) {
            return 'Network error. Please verify the server is running and try again.';
        }
        // The server responded with an error status.
        if (error.response) {
            const message =
                error.response.data?.message ||
                'The server rejected the upload.';
            return message;
        }
        // Request was made but no response received (server offline).
        if (!error.response) {
            return 'No response from server. Please make sure the backend is running.';
        }
    }
    if (error instanceof Error) {
        return error.message;
    }
    return 'An unexpected error occurred during upload.';
}
