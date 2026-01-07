// lib/api/upload.ts
import {getBrowserApiBase} from './url';
import {requestJson} from './request';

export interface UploadedFileEntity {
  originalName: string;
  fileName: string;
  path: string;
  size: number;
  mimeType: string;
  url: string;
  uploadedAt: string; // ISO string
}
const API_BASE = getBrowserApiBase();

export async function uploadFile(file: File): Promise<UploadedFileEntity> {
  const formData = new FormData();
  formData.append('file', file);

  return requestJson<UploadedFileEntity>(
    `${API_BASE}/uploads`,
    {
      method: 'POST',
      body: formData,
      credentials: 'include',
    },
    {fallbackMessage: 'Erreur lors de l’upload du fichier'}
  );
}
