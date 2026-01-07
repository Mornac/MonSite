type RequestErrorOptions = {
  fallbackMessage?: string;
};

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
  const response = await fetch(input, init);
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
  const response = await fetch(input, init);
  const body = await parseResponseBody<unknown>(response);

  if (!response.ok) {
    throw new Error(
      resolveErrorMessage(response, body, options?.fallbackMessage)
    );
  }
}
