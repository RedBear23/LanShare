export interface SharedFile {
  id: number;
  original_name: string;
  size: number;
  mime_type?: string;
  uploaded_at: string;
}

export interface FileUploadResponse extends SharedFile {}

export type UploadProgressCallback = (progress: number) => void;
