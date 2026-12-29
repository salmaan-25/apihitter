import type { HttpMethod, RequestTab } from "../types/api";

export const METHODS: readonly HttpMethod[] = [
  "GET",
  "POST",
  "PUT",
  "DELETE",
  "PATCH",
] as const;

export const REQUEST_TABS: readonly RequestTab[] = [
  "Params",
  "Headers",
  "Auth",
  "Body",
] as const;

export const HISTORY_STORAGE_KEY = "api-hitter-history-v1";
export const MAX_HISTORY_ITEMS = 8;

export const MIN_RESPONSE_LIMIT = 1;
export const MAX_RESPONSE_LIMIT = 50;
export const DEFAULT_RESPONSE_LIMIT = 5;

export const DEFAULT_PLACEHOLDER_URL =
  "https://jsonplaceholder.typicode.com/users";

export const BODY_ENABLED_METHODS = new Set<HttpMethod>([
  "POST",
  "PUT",
  "PATCH",
  "DELETE",
]);

export const BODY_REQUIRED_METHODS = new Set<HttpMethod>([
  "POST",
  "PUT",
  "PATCH",
]);

export const SLICEABLE_ARRAY_KEYS = ["data", "results", "items"] as const;

export const FONT_FAMILY_SANS = '"IBM Plex Sans", sans-serif';
export const FONT_FAMILY_MONO = '"IBM Plex Mono", monospace';
