import { PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import crypto from 'crypto';
import { r2Client } from '../lib/r2client';

export interface ItemAvatarSignedUrl {
  uploadUrl: string;
  publicUrl: string;
}

export async function createItemAvatarSignedUrl(
  contentType: string,
  originalFilename?: string // Optional: pass this to get the extension
): Promise<ItemAvatarSignedUrl> {
  // Get extension from filename or fallback to content type (e.g., image/jpeg -> jpg)
  const ext = originalFilename
    ? originalFilename.split('.').pop()
    : contentType.split('/')[1];

  // Key now looks like: items/UUID.jpg
  const key = `items/${crypto.randomUUID()}.${ext}`;

  const command = new PutObjectCommand({
    Bucket: process.env.R2_BUCKET_NAME!,
    Key: key,
    ContentType: contentType, // This tells R2 how to serve the file
  });

  const uploadUrl = await getSignedUrl(r2Client, command, {
    expiresIn: 300, // 5 minutes
  });

  return {
    uploadUrl,
    publicUrl: `${process.env.R2_PUBLIC_URL}/${key}`,
  };
}
