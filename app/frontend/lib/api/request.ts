type RequestErrorOptions = {
  fallbackMessage?: string;
};

import {getBrowserApiBase} from './url';

const CSRF_HEADER_NAME = 'X-CSRF-Token';
const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);
let csrfToken: string | null = null;
let csrfPromise: Promise<string | null> | null = null;

async function fetchCsrfToken(): Promise<string | null> {
  if (typeof window === 'undefined') return null;

  if (csrfToken) return csrfToken;
  if (csrfPromise) return csrfPromise;

  csrfPromise = fetch(`${getBrowserApiBase()}/auth/csrf`, {
    method: 'GET',
    credentials: 'include',
  })
    .then(async (response) => {
      const body = await response.json().catch(() => null) as {token?: string} | null;
      csrfToken = body?.token ?? null;
      return csrfToken;
    })
    .catch(() => null)
    .finally(() => {
      csrfPromise = null;
    });

  return csrfPromise;
}

function hasHeader(headers: HeadersInit | undefined, name: string): boolean {
  if (!headers) return false;
  if (headers instanceof Headers) {
    return headers.has(name);
  }
  if (Array.isArray(headers)) {
    return headers.some(([key]) => key.toLowerCase() === name.toLowerCase());
  }
  return Object.keys(headers).some(
    (key) => key.toLowerCase() === name.toLowerCase()
  );
}

function withCsrfHeader(
  headers: HeadersInit | undefined,
  token: string
): HeadersInit {
  if (!headers) {
    return {[CSRF_HEADER_NAME]: token};
  }
  if (headers instanceof Headers) {
    headers.set(CSRF_HEADER_NAME, token);
    return headers;
  }
  if (Array.isArray(headers)) {
    return [...headers, [CSRF_HEADER_NAME, token]];
  }
  return {...headers, [CSRF_HEADER_NAME]: token};
}

async function parseResponseBody<T>(response: Response) {
  const text = await response.text();
  if (!text) {
    return {data: null as T | null, text: ''};
  }

  try {
    return {data: JSON.parse(text) as T, text};
  } catch {
    return {data: null as T | null, text};
  }
}

function resolveErrorMessage(
  response: Response,
  body: {data: unknown; text: string},
  fallbackMessage?: string
) {
  const apiMessage =
    body.data &&
    typeof body.data === 'object' &&
    'message' in body.data &&
    typeof (body.data as {message?: unknown}).message === 'string'
      ? (body.data as {message: string}).message
      : null;

  if (apiMessage) return apiMessage;
  if (body.text) return body.text;
  if (fallbackMessage) return fallbackMessage;
  return `Erreur ${response.status}`;
}

export async function requestJson<T>(
  input: RequestInfo | URL,
  init?: RequestInit,
  options?: RequestErrorOptions
): Promise<T> {
  const method = (init?.method ?? 'GET').toUpperCase();
  let headers = init?.headers;
  const credentials =
    init?.credentials ?? (typeof window !== 'undefined' ? 'include' : undefined);

  if (!SAFE_METHODS.has(method) && typeof window !== 'undefined') {
    const token = await fetchCsrfToken();
    if (token && !hasHeader(headers, CSRF_HEADER_NAME)) {
      headers = withCsrfHeader(headers, token);
    }
  }

  const response = await fetch(input, {...init, headers, credentials});
  const body = await parseResponseBody<T>(response);

  if (!response.ok) {
    throw new Error(
      resolveErrorMessage(response, body, options?.fallbackMessage)
    );
  }

  if (body.data === null) {
    return {} as T;
  }

  return body.data;
}

export async function requestNoContent(
  input: RequestInfo | URL,
  init?: RequestInit,
  options?: RequestErrorOptions
): Promise<void> {
  const method = (init?.method ?? 'GET').toUpperCase();
  let headers = init?.headers;
  const credentials =
    init?.credentials ?? (typeof window !== 'undefined' ? 'include' : undefined);

  if (!SAFE_METHODS.has(method) && typeof window !== 'undefined') {
    const token = await fetchCsrfToken();
    if (token && !hasHeader(headers, CSRF_HEADER_NAME)) {
      headers = withCsrfHeader(headers, token);
    }
  }

  const response = await fetch(input, {...init, headers, credentials});
  const body = await parseResponseBody<unknown>(response);

  if (!response.ok) {
    throw new Error(
      resolveErrorMessage(response, body, options?.fallbackMessage)
    );
  }
}
