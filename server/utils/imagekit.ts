import crypto from 'node:crypto';
import type { ImageKitStatusResponse, ImageUploadResponse } from '../../shared/types.ts';

const ALLOWED_IMAGE_MIME = /^data:image\/(png|jpeg|jpg|webp|gif);base64,([A-Za-z0-9+/=]+)$/;
const ALLOWED_FOLDERS = new Set(['sociology-thinkers', 'sociology-topics']);
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

function isRealSecret(val: string | undefined, placeholders: string[]): val is string {
  if (!val) return false;
  const trimmed = val.trim();
  if (!trimmed) return false;
  return !placeholders.some((p) => trimmed.includes(p));
}

function getImageKitConfig() {
  const publicKey = process.env.IMAGEKIT_PUBLIC_KEY?.trim();
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY?.trim();
  const urlEndpoint = process.env.IMAGEKIT_URL_ENDPOINT?.trim();

  const hasPublic = isRealSecret(publicKey, ['your_public_key']);
  const hasPrivate = isRealSecret(privateKey, ['your_private_key']);
  const hasEndpoint = isRealSecret(urlEndpoint, ['your_imagekit_id']);

  return {
    publicKey: hasPublic ? publicKey! : '',
    privateKey: hasPrivate ? privateKey! : '',
    urlEndpoint: hasEndpoint ? urlEndpoint! : '',
    configured: hasPublic && hasPrivate && hasEndpoint,
  };
}

export function getImageKitStatus(): ImageKitStatusResponse {
  const cfg = getImageKitConfig();
  return {
    configured: cfg.configured,
    provider: 'imagekit',
    urlEndpoint: cfg.configured ? cfg.urlEndpoint : undefined,
  };
}

export function createImageKitClientAuth() {
  const cfg = getImageKitConfig();
  if (!cfg.configured) {
    throw new Error(
      'ImageKit credentials are not configured on the server. Set IMAGEKIT_PUBLIC_KEY, IMAGEKIT_PRIVATE_KEY, and IMAGEKIT_URL_ENDPOINT in environment secrets.'
    );
  }

  const token = crypto.randomUUID();
  const expire = Math.floor(Date.now() / 1000) + 1800; // 30 minutes
  const signature = crypto
    .createHmac('sha1', cfg.privateKey)
    .update(token + expire)
    .digest('hex');

  return {
    token,
    expire,
    signature,
    publicKey: cfg.publicKey,
    urlEndpoint: cfg.urlEndpoint,
  };
}

export async function uploadBase64ToImageKit(input: {
  fileDataUrl: string;
  fileName: string;
  folder?: string;
}): Promise<ImageUploadResponse> {
  const cfg = getImageKitConfig();
  if (!cfg.configured) {
    throw new Error(
      'ImageKit credentials are not configured on the server. Set IMAGEKIT_PUBLIC_KEY, IMAGEKIT_PRIVATE_KEY, and IMAGEKIT_URL_ENDPOINT in environment secrets.'
    );
  }

  const match = ALLOWED_IMAGE_MIME.exec(input.fileDataUrl.trim());
  if (!match) {
    throw new Error('Only PNG, JPEG, WEBP, or GIF base64 image files are accepted.');
  }

  const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
  const base64Body = match[2];
  const decodedBuffer = Buffer.from(base64Body, 'base64');

  if (decodedBuffer.byteLength === 0 || decodedBuffer.byteLength > MAX_UPLOAD_BYTES) {
    throw new Error('Image file must be non-empty and under 5 MB.');
  }

  const cleanBaseName =
    input.fileName
      .trim()
      .replace(/\.[^.]+$/, '')
      .replace(/[^a-zA-Z0-9_-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60) || 'archival-image';

  const safeFileName = `${cleanBaseName}-${Date.now().toString(36)}.${ext}`;
  const safeFolder =
    input.folder && ALLOWED_FOLDERS.has(input.folder) ? input.folder : 'sociology-thinkers';

  const form = new FormData();
  form.append('file', input.fileDataUrl.trim());
  form.append('fileName', safeFileName);
  form.append('folder', `/${safeFolder}`);
  form.append('useUniqueFileName', 'true');

  const authHeader = `Basic ${Buffer.from(`${cfg.privateKey}:`).toString('base64')}`;

  const response = await fetch('https://upload.imagekit.io/api/v1/files/upload', {
    method: 'POST',
    headers: {
      Authorization: authHeader,
    },
    body: form,
  });

  const payload = (await response.json().catch(() => ({}))) as Record<string, unknown>;
  if (!response.ok) {
    const msg =
      typeof payload.message === 'string'
        ? payload.message
        : `ImageKit upload failed (${response.status}).`;
    throw new Error(msg);
  }

  if (typeof payload.url !== 'string' || typeof payload.fileId !== 'string') {
    throw new Error('Unexpected response returned by ImageKit upload service.');
  }

  return {
    url: payload.url,
    thumbnailUrl: typeof payload.thumbnailUrl === 'string' ? payload.thumbnailUrl : undefined,
    fileId: payload.fileId,
    name: typeof payload.name === 'string' ? payload.name : safeFileName,
    width: typeof payload.width === 'number' ? payload.width : undefined,
    height: typeof payload.height === 'number' ? payload.height : undefined,
  };
}
