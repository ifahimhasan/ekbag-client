const MAX_BYTES = 2 * 1024 * 1024;
const fail = (status: number, message: string) => Response.json({ message }, { status });

/** Passes a profile photo to imgBB, so the API key never reaches the browser. */
export async function POST(request: Request) {
  // Only our own pages may use this route.
  const origin = request.headers.get('origin');
  if (!origin || new URL(origin).host !== request.headers.get('host')) return fail(403, 'Not allowed');

  const key = process.env.IMGBB_API_KEY;
  if (!key) return fail(503, 'Photo upload is not set up yet. You can continue without a photo.');

  const image = await request
    .formData()
    .then((form) => form.get('image'))
    .catch(() => null);
  if (!(image instanceof File) || !image.type.startsWith('image/')) return fail(400, 'Choose a photo');
  if (image.size > MAX_BYTES) return fail(413, 'The photo is too large');

  const body = new FormData();
  body.set('image', image);
  try {
    const response = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(key)}`, {
      method: 'POST',
      body,
      signal: AbortSignal.timeout(20_000),
    });
    const result = (await response.json()) as { data?: { display_url?: string; url?: string } };
    const url = result.data?.display_url ?? result.data?.url;
    if (!response.ok || !url) throw new Error(`imgBB answered ${response.status}`);
    return Response.json({ url });
  } catch (error) {
    console.error('Upload:', error instanceof Error ? error.message : error);
    return fail(502, 'The photo could not be uploaded. Try again in a moment.');
  }
}
