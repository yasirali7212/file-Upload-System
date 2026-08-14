export type FileType = 'image' | 'pdf' | 'unknown';

export interface UploadedFile {
    name: string;
    url: string;
    size: number;
    type: string;
}
