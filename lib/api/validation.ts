export const MAX_QUERY_LENGTH = 2048;
export const MAX_QUERY_PARAMETERS = 10;
export const MAX_PARAMETER_LENGTH = 256;

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export class ApiInputError extends Error {
  constructor() {
    super("Invalid request parameters");
    this.name = "ApiInputError";
  }
}

export function isValidUuid(
  value: unknown
): value is string {
  return (
    typeof value === "string" &&
    value.length === 36 &&
    UUID_PATTERN.test(value)
  );
}

export function validateQueryParameters(
  request: Request,
  allowedParameters: readonly string[] = []
): URLSearchParams {
  const url = new URL(request.url);

  if (url.search.length > MAX_QUERY_LENGTH) {
    throw new ApiInputError();
  }

  const params = url.searchParams;

  if (params.size > MAX_QUERY_PARAMETERS) {
    throw new ApiInputError();
  }

  const seen = new Set<string>();

  for (const [key, value] of params.entries()) {
    if (
      !allowedParameters.includes(key) ||
      seen.has(key) ||
      value.length === 0 ||
      value.length > MAX_PARAMETER_LENGTH ||
      /[\u0000-\u001f\u007f]/.test(value)
    ) {
      throw new ApiInputError();
    }

    seen.add(key);
  }

  return params;
}

export function getOptionalUuid(
  params: URLSearchParams,
  key: string
): string | undefined {
  const value = params.get(key);

  if (value === null) {
    return undefined;
  }

  if (!isValidUuid(value)) {
    throw new ApiInputError();
  }

  return value.toLowerCase();
}