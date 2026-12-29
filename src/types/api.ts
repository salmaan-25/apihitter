export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";

export type RequestTab = "Params" | "Headers" | "Auth" | "Body";

export type AuthType = "none" | "bearer" | "basic";

export type KeyValueRow = {
  id: string;
  key: string;
  value: string;
  enabled: boolean;
};

export type HistoryItem = {
  id: string;
  url: string;
  method: HttpMethod;
  limit: number;
  body: string;
  bodyFields: KeyValueRow[];
  params: KeyValueRow[];
  headers: KeyValueRow[];
  authType: AuthType;
  bearerToken: string;
  basicUser: string;
  basicPass: string;
  createdAt: string;
};

export type FetchOptions = {
  method?: string;
  body?: string;
  headers?: Record<string, string>;
  trigger?: number;
};

export type FetchMeta = {
  status: number | null;
  statusText: string | null;
  durationMs: number | null;
  sizeBytes: number | null;
  responseHeaders: Record<string, string>;
  contentType: string | null;
};
