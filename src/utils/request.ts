import {
  MAX_RESPONSE_LIMIT,
  MIN_RESPONSE_LIMIT,
  SLICEABLE_ARRAY_KEYS,
} from "../constants/api";
import type { AuthType, HttpMethod, KeyValueRow } from "../types/api";

export const createId = (): string =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;

export const createEmptyRow = (): KeyValueRow => ({
  id: createId(),
  key: "",
  value: "",
  enabled: true,
});

export const normalizeRows = (rows: KeyValueRow[]): KeyValueRow[] =>
  rows.length ? rows.map((row) => ({ ...row })) : [createEmptyRow()];

export const clampLimit = (limit: number): number =>
  Math.max(
    MIN_RESPONSE_LIMIT,
    Math.min(MAX_RESPONSE_LIMIT, Math.floor(limit || MIN_RESPONSE_LIMIT)),
  );

export const buildKeyValueMap = (
  rows: KeyValueRow[],
): Record<string, string> =>
  rows
    .filter((item) => item.enabled && item.key.trim())
    .reduce<Record<string, string>>((acc, item) => {
      acc[item.key.trim()] = item.value;
      return acc;
    }, {});

export const buildBodyFromRows = (rows: KeyValueRow[]): string => {
  const payload = buildKeyValueMap(rows);
  if (Object.keys(payload).length === 0) {
    return "";
  }
  return JSON.stringify(payload, null, 2);
};

export const buildAuthHeader = (
  authType: AuthType,
  bearerToken: string,
  basicUser: string,
  basicPass: string,
): Record<string, string> => {
  const header: Record<string, string> = {};

  if (authType === "bearer" && bearerToken.trim()) {
    header.Authorization = `Bearer ${bearerToken.trim()}`;
    return header;
  }

  if (authType === "basic" && (basicUser.trim() || basicPass.trim())) {
    const token = btoa(`${basicUser}:${basicPass}`);
    header.Authorization = `Basic ${token}`;
  }

  return header;
};

export const sliceDisplayData = (data: unknown, limit: number): unknown => {
  if (data === null || data === undefined) {
    return null;
  }

  if (Array.isArray(data)) {
    return data.slice(0, limit);
  }

  if (typeof data === "object") {
    const record = data as Record<string, unknown>;
    const arrayKey = SLICEABLE_ARRAY_KEYS.find((key) =>
      Array.isArray(record[key]),
    );
    if (arrayKey) {
      return {
        ...record,
        [arrayKey]: (record[arrayKey] as unknown[]).slice(0, limit),
      };
    }
    return record;
  }

  return data;
};

export const formatPayloadSize = (sizeBytes: number | null): string => {
  if (sizeBytes === null) {
    return "-";
  }
  if (sizeBytes >= 1024) {
    return `${(sizeBytes / 1024).toFixed(1)} KB`;
  }
  return `${sizeBytes} bytes`;
};

export const getMethodTone = (
  method: HttpMethod,
): "success" | "primary" | "warning" | "error" => {
  switch (method) {
    case "GET":
      return "success";
    case "POST":
      return "primary";
    case "PUT":
    case "PATCH":
      return "warning";
    case "DELETE":
      return "error";
  }
};
