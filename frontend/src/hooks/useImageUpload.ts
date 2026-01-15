import { apiClient } from '../lib/apiClient';
import { imageSrcToFile } from '../lib/utils';

export function useImageUpload() {
  async function upload(imageSrc?: string): Promise<string | undefined> {
    if (!imageSrc) return undefined;

    const file = await imageSrcToFile(imageSrc);

    const response = await apiClient.post('/items/avatar/signed-url', {
      contentType: file.type,
      originalFilename: file.name,
    });

    const result = response.data ? response.data : response;

    const urlToUploadTo = result.uploadUrl || result.putUrl || result.url;
    const publicUrl = result.publicUrl;

    if (!urlToUploadTo) {
      console.error('API Response Structure:', response);
      throw new Error('Could not find uploadUrl in server response');
    }

    const uploadRes = await fetch(urlToUploadTo, {
      method: 'PUT',
      body: file,
      headers: {
        'Content-Type': file.type,
      },
    });

    if (!uploadRes.ok) throw new Error('Failed to upload to R2');

    return publicUrl;
  }

  return { upload };
}
