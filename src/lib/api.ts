/** Requests from the browser. They go to this website, which passes them to the server. */

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

interface Options {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
  /** true sends the JWT, which every private route needs */
  auth?: boolean;
}

let token: { value: string; expires: number } | undefined;
let pending: Promise<string> | undefined;

async function read(response: Response) {
  const text = await response.text();
  let data: { message?: string } | null = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    // An error page instead of JSON
  }
  if (!response.ok) {
    const message = data?.message ?? 'The server is not answering. Please try again in a moment.';
    throw new ApiError(response.status, message);
  }
  return data;
}

/** The login cookie buys a short-lived JWT. It stays in memory, never in local storage. */
function getToken() {
  if (token && token.expires > Date.now() + 30_000) return Promise.resolve(token.value);
  pending ??= fetch('/api/auth/token')
    .then(read)
    .then((data) => {
      const value = (data as { token: string }).token;
      const payload = JSON.parse(atob(value.split('.')[1]!.replace(/-/g, '+').replace(/_/g, '/')));
      token = { value, expires: payload.exp * 1000 };
      return value;
    })
    .finally(() => {
      pending = undefined;
    });
  return pending;
}

export async function api<T>(path: string, { method = 'GET', body, auth = false }: Options = {}): Promise<T> {
  const send = async () =>
    fetch(`/api${path}`, {
      method,
      headers: {
        ...(body === undefined ? {} : { 'content-type': 'application/json' }),
        ...(auth ? { authorization: `Bearer ${await getToken()}` } : {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });

  let response: Response;
  try {
    response = await send();
    if (response.status === 401 && auth && token) {
      token = undefined; // the token ran out, so fetch a new one and try once more
      response = await send();
    }
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(0, 'You seem to be offline. Check your connection and try again.');
  }
  return (await read(response)) as T;
}

export function query(params: Record<string, string | number | boolean | undefined>) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') search.set(key, String(value));
  }
  return `?${search}`;
}

export const errorMessage = (error: unknown) =>
  error instanceof Error ? error.message : 'Something went wrong. Please try again.';
