import { useCallback, useEffect, useState } from 'react';
import { FileDropzone } from './FileDropzone';
import { FilePreview } from './FilePreview';
import { UploadProgress } from './UploadProgress';
import { UploadSuccess } from './UploadSuccess';
import { ToastContainer } from './Toast';
import { useToast } from '../hooks/useToast';
import { uploadFile, getErrorMessage } from '../services/uploadService';
import { validateFile } from '../utils/fileValidation';
import type { UploadedFile } from '../types/upload';

type Screen = 'drop' | 'preview' | 'uploading' | 'success';

/**
 * FileUpload is the top-level orchestrator for the entire upload flow.
 *
 * Flow:
 *   drop zone → (validate) → preview → (upload) → progress → success
 * Any error during the flow is surfaced as a toast and the user is returned
 * to a sensible screen so they can retry.
 */
export default function FileUpload() {
    const [file, setFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [screen, setScreen] = useState<Screen>('drop');
    const [progress, setProgress] = useState(0);
    const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
    const [abortController, setAbortController] =
        useState<AbortController | null>(null);

    const { toasts, addToast, removeToast } = useToast();

    // Revoke the object URL whenever the preview source changes.
    useEffect(() => {
        return () => {
            if (previewUrl) URL.revokeObjectURL(previewUrl);
        };
    }, [previewUrl]);

    /**
     * Called by the drop zone / file picker when a file is chosen.
     * Runs client-side validation before advancing to the preview screen.
     */
    const handleFileSelect = useCallback(
        (selectedFile: File) => {
            const result = validateFile(selectedFile);
            if (!result.valid) {
                addToast('error', result.error ?? 'Invalid file.');
                setScreen('drop');
                return;
            }
            // Revoke the previous preview URL to prevent memory leaks.
            if (previewUrl) URL.revokeObjectURL(previewUrl);
            setFile(selectedFile);
            setPreviewUrl(URL.createObjectURL(selectedFile));
            setScreen('preview');
            setProgress(0);
            setUploadedFile(null);
        },
        [addToast, previewUrl]
    );

    /**
     * Start the real upload via Axios with progress tracking.
     */
    const handleUpload = useCallback(() => {
        if (!file) return;
        setScreen('uploading');
        setProgress(0);

        const controller = new AbortController();
        setAbortController(controller);

        uploadFile(file, (percent) => setProgress(percent), controller.signal)
            .then((data) => {
                if (data.success) {
                    setUploadedFile(data.file);
                    setScreen('success');
                } else {
                    throw new Error(data.message || 'Upload failed.');
                }
            })
            .catch((err: unknown) => {
                if (
                    err &&
                    (err as { name?: string; code?: string }).name ===
                    'CanceledError' ||
                    (err as { name?: string }).name === 'AbortError' ||
                    (err as { code?: string }).code === 'ERR_CANCELED'
                ) {
                    addToast('info', 'Upload was cancelled.');
                } else {
                    addToast('error', getErrorMessage(err));
                }
                // Return to the preview so the user can retry.
                setScreen('preview');
            })
            .finally(() => {
                setAbortController(null);
            });
    }, [file, addToast]);

    /** Abort the in-flight upload. */
    const handleCancel = useCallback(() => {
        abortController?.abort();
    }, [abortController]);

    /** Remove the selected file and return to the drop zone. */
    const handleRemove = useCallback(() => {
        if (previewUrl) URL.revokeObjectURL(previewUrl);
        setFile(null);
        setPreviewUrl(null);
        setUploadedFile(null);
        setProgress(0);
        setScreen('drop');
    }, [previewUrl]);

    /** Start over after a successful upload. */
    const handleUploadAnother = useCallback(() => {
        if (previewUrl) URL.revokeObjectURL(previewUrl);
        setFile(null);
        setPreviewUrl(null);
        setUploadedFile(null);
        setProgress(0);
        setScreen('drop');
    }, [previewUrl]);

    return (
        <div className="w-full">
            {screen === 'drop' && (
                <FileDropzone onFileSelect={handleFileSelect} disabled={false} />
            )}

            {screen === 'preview' && file && previewUrl && (
                <FilePreview
                    file={file}
                    previewUrl={previewUrl}
                    onUpload={handleUpload}
                    onRemove={handleRemove}
                />
            )}

            {screen === 'uploading' && file && (
                <UploadProgress
                    progress={progress}
                    file={file}
                    onCancel={handleCancel}
                />
            )}

            {screen === 'success' && uploadedFile && (
                <UploadSuccess
                    uploadedFile={uploadedFile}
                    onUploadAnother={handleUploadAnother}
                />
            )}

            <ToastContainer toasts={toasts} onRemove={removeToast} />
        </div>
    );
}
