import ky, { type KyInstance, type Options } from "ky";

const DEFAULT_TIMEOUT = 30_000;

const createApiClient = (prefixUrl?: string): KyInstance => {
  return ky.create({
    prefixUrl: prefixUrl ?? process.env.NEXT_PUBLIC_API_URL ?? "/api",
    timeout: DEFAULT_TIMEOUT,
    retry: { limit: 2, methods: ["get"], statusCodes: [408, 502, 503, 504] },
  });
};

export const apiClient = createApiClient();

export const createServerClient = (
  headers?: Record<string, string>,
): KyInstance => {
  return createApiClient().extend({
    headers: headers ?? {},
  });
};

export type { Options as RequestOptions };
