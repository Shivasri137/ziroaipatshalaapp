export const API_SECURITY_HEADERS = Object.freeze({
  "Cache-Control": "private, no-store, max-age=0",
  "X-Content-Type-Options": "nosniff",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Referrer-Policy": "no-referrer",
});

export function createApiHeaders(
  additionalHeaders?: HeadersInit
): Headers {
  const headers = new Headers(additionalHeaders);

  for (const [name, value] of Object.entries(
    API_SECURITY_HEADERS
  )) {
    headers.set(name, value);
  }

  return headers;
}