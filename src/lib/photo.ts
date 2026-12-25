import { ApiError } from './api';

const SIZE = 512;

/** Cuts a photo to a small square in the browser, so uploads stay quick on slow connections. */
async function shrink(file: File) {
  const bitmap = await createImageBitmap(file).catch(() => {
    throw new ApiError(400, 'This file is not a photo we can read. Try a JPG or PNG.');
  });
  const side = Math.min(bitmap.width, bitmap.height);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = Math.min(SIZE, side);
  canvas
    .getContext('2d')!
    .drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, canvas.width, canvas.height);
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new ApiError(400, 'This photo could not be read'))), 'image/jpeg', 0.88),
  );
}

/** Sends a photo to imgBB through our own route and returns its address. */
export async function uploadPhoto(file: File) {
  const body = new FormData();
  body.set('image', await shrink(file), 'photo.jpg');
  const response = await fetch('/upload', { method: 'POST', body }).catch(() => null);
  const data = (await response?.json().catch(() => null)) as { url?: string; message?: string } | null;
  if (!data?.url) throw new ApiError(response?.status ?? 0, data?.message ?? 'The photo could not be uploaded. Try again.');
  return data.url;
}
