import { useEffect, useMemo, useState, type FormEvent } from "react";
import { type Dispatch, type SetStateAction } from "react";
import useFetch from "../hooks/useFetch";

const METHODS = ["GET", "POST", "PUT", "DELETE", "PATCH"] as const;
const TABS = ["Params", "Headers", "Auth", "Body"] as const;
const HISTORY_STORAGE_KEY = "api-hitter-history-v1";
const BODY_ENABLED_METHODS = new Set<HttpMethod>([
  "POST",
  "PUT",
  "PATCH",
  "DELETE",
]);
const BODY_REQUIRED_METHODS = new Set<HttpMethod>(["POST", "PUT", "PATCH"]);

const createId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;

type HttpMethod = (typeof METHODS)[number];
type ActiveTab = (typeof TABS)[number];

type KeyValueRow = {
  id: string;
  key: string;
  value: string;
  enabled: boolean;
};

const createEmptyRow = (): KeyValueRow => ({
  id: createId(),
  key: "",
  value: "",
  enabled: true,
});

const normalizeRows = (rows: KeyValueRow[]) =>
  rows.length ? rows.map((row) => ({ ...row })) : [createEmptyRow()];

type AuthType = "none" | "bearer" | "basic";

type HistoryItem = {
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

const WorkspacePage = () => {
  const [inputUrl, setInputUrl] = useState("");
  const [activeUrl, setActiveUrl] = useState("");
  const [limit, setLimit] = useState(5);
  const [formError, setFormError] = useState<string | null>(null);
  const [method, setMethod] = useState<HttpMethod>("GET");
  const [deleteConfirmed, setDeleteConfirmed] = useState(false);
  const [body, setBody] = useState("");
  const [activeTab, setActiveTab] = useState<ActiveTab>("Params");
  const [bodyFields, setBodyFields] = useState<KeyValueRow[]>([
    createEmptyRow(),
  ]);
  const [params, setParams] = useState<KeyValueRow[]>([createEmptyRow()]);
  const [headers, setHeaders] = useState<KeyValueRow[]>([createEmptyRow()]);
  const [authType, setAuthType] = useState<AuthType>("none");
  const [bearerToken, setBearerToken] = useState("");
  const [basicUser, setBasicUser] = useState("");
  const [basicPass, setBasicPass] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try {
      const stored = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (!stored) return [];
      const parsed = JSON.parse(stored) as HistoryItem[];
      return Array.isArray(parsed) ? parsed.slice(0, 8) : [];
    } catch {
      return [];
    }
  });
  const [requestKey, setRequestKey] = useState(0);

  const methodAllowsBody = BODY_ENABLED_METHODS.has(method);
  const methodRequiresBody = BODY_REQUIRED_METHODS.has(method);

  useEffect(() => {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
  }, [history]);

  const authHeader = useMemo<Record<string, string>>(() => {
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
  }, [authType, bearerToken, basicUser, basicPass]);

  const headersObject = useMemo(() => {
    const selected = headers.filter((item) => item.enabled && item.key.trim());
    return selected.reduce<Record<string, string>>((acc, item) => {
      acc[item.key.trim()] = item.value;
      return acc;
    }, {});
  }, [headers]);

  const requestOptions = useMemo(() => {
    const trimmedBody = body.trim();
    return {
      method,
      body: methodAllowsBody && trimmedBody ? trimmedBody : undefined,
      headers: {
        ...headersObject,
        ...authHeader,
      },
      trigger: requestKey,
    };
  }, [method, body, headersObject, authHeader, requestKey, methodAllowsBody]);

  const { data, loading, error, meta } = useFetch<unknown>(
    activeUrl,
    requestOptions,
  );

  const safeLimit = Math.max(1, Math.min(50, Math.floor(limit || 1)));

  const displayData = useMemo(() => {
    if (data === null || data === undefined) return null;
    if (Array.isArray(data)) return data.slice(0, safeLimit);
    if (typeof data === "object") {
      const record = data as Record<string, unknown>;
      const arrayKey = ["data", "results", "items"].find((key) =>
        Array.isArray(record[key]),
      );
      if (arrayKey) {
        return {
          ...record,
          [arrayKey]: (record[arrayKey] as unknown[]).slice(0, safeLimit),
        };
      }
      return record;
    }
    return data;
  }, [data, safeLimit]);

  const addRow = (setter: Dispatch<SetStateAction<KeyValueRow[]>>) => {
    setter((rows) => [...rows, createEmptyRow()]);
  };

  const updateRow = (
    setter: Dispatch<SetStateAction<KeyValueRow[]>>,
    id: string,
    changes: Partial<KeyValueRow>,
  ) => {
    setter((rows) =>
      rows.map((row) => (row.id === id ? { ...row, ...changes } : row)),
    );
  };

  const removeRow = (
    setter: Dispatch<SetStateAction<KeyValueRow[]>>,
    id: string,
  ) => {
    setter((rows) => rows.filter((row) => row.id !== id));
  };

  const buildBodyFromFields = () => {
    const entries = bodyFields.filter(
      (item) => item.enabled && item.key.trim(),
    );
    if (!entries.length) return "";
    const payload = entries.reduce<Record<string, string>>((acc, item) => {
      acc[item.key.trim()] = item.value;
      return acc;
    }, {});
    return JSON.stringify(payload, null, 2);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = inputUrl.trim();

    if (!trimmed) {
      setFormError("Add a full API URL to hit.");
      return;
    }

    try {
      new URL(trimmed);
    } catch {
      setFormError("Enter a valid URL, including https://");
      return;
    }

    if (method === "DELETE" && !deleteConfirmed) {
      setFormError("Confirm delete intent before sending a DELETE request.");
      return;
    }

    let resolvedBody = body;

    if (methodAllowsBody && !resolvedBody.trim()) {
      const fieldBody = buildBodyFromFields();
      if (fieldBody) {
        resolvedBody = fieldBody;
        setBody(fieldBody);
      }
    }

    if (methodRequiresBody && !resolvedBody.trim()) {
      setFormError(`${method} requests should include a valid JSON body.`);
      return;
    }

    if (methodAllowsBody && resolvedBody.trim()) {
      try {
        JSON.parse(resolvedBody);
      } catch {
        setFormError("Request body must be valid JSON.");
        return;
      }
    }

    setFormError(null);
    const url = new URL(trimmed);
    params
      .filter((item) => item.enabled && item.key.trim())
      .forEach((item) => {
        url.searchParams.set(item.key.trim(), item.value);
      });

    const finalUrl = url.toString();
    setActiveUrl(finalUrl);
    setRequestKey((value) => value + 1);
    const snapshotParams = params.map((item) => ({ ...item }));
    const snapshotHeaders = headers.map((item) => ({ ...item }));
    const snapshotBodyFields = bodyFields.map((item) => ({ ...item }));
    setHistory((items) => [
      {
        id: createId(),
        url: finalUrl,
        method,
        limit: safeLimit,
        body: resolvedBody,
        bodyFields: snapshotBodyFields,
        params: snapshotParams,
        headers: snapshotHeaders,
        authType,
        bearerToken,
        basicUser,
        basicPass,
        createdAt: new Date().toLocaleTimeString(),
      },
      ...items.slice(0, 7),
    ]);
  };

  const applyHistory = (item: HistoryItem) => {
    setInputUrl(item.url);
    setActiveUrl(item.url);
    setMethod(item.method);
    setLimit(item.limit);
    setBody(item.body);
    setBodyFields(normalizeRows(item.bodyFields));
    setParams(normalizeRows(item.params));
    setHeaders(normalizeRows(item.headers));
    setAuthType(item.authType);
    setBearerToken(item.bearerToken);
    setBasicUser(item.basicUser);
    setBasicPass(item.basicPass);
    setDeleteConfirmed(false);
    setRequestKey((value) => value + 1);
  };

  return (
    <section className="workspace">
      <div className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Control center</p>
            <h2>API Hitter Workspace</h2>
          </div>
          <div className="status">
            <span className={loading ? "pulse" : "idle"}></span>
            {loading ? "Fetching" : activeUrl ? "Ready" : "Idle"}
          </div>
        </div>

        <form className="api-form" onSubmit={handleSubmit}>
          <label>
            API URL
            <input
              type="url"
              placeholder="https://jsonplaceholder.typicode.com/users"
              value={inputUrl}
              onChange={(event) => setInputUrl(event.target.value)}
            />
          </label>
          <label>
            Response count
            <input
              type="number"
              min={1}
              max={50}
              value={limit}
              onChange={(event) =>
                setLimit(Number.parseInt(event.target.value, 10))
              }
            />
          </label>
          <label>
            HTTP Method
            <div className="method-row">
              {METHODS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`method-pill ${method === item ? "active" : ""}`}
                  onClick={() => setMethod(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </label>
          <button className="cta" type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send request"}
          </button>
        </form>

        {method === "DELETE" && (
          <label className="delete-check">
            <input
              type="checkbox"
              checked={deleteConfirmed}
              onChange={(event) => setDeleteConfirmed(event.target.checked)}
            />
            I understand this request can permanently remove data.
          </label>
        )}

        <div className="tabs">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`tab ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "Params" && (
          <div className="kv-grid">
            {params.map((row) => (
              <div className="kv-row" key={row.id}>
                <input
                  className="kv-check"
                  type="checkbox"
                  checked={row.enabled}
                  onChange={(event) =>
                    updateRow(setParams, row.id, {
                      enabled: event.target.checked,
                    })
                  }
                />
                <input
                  placeholder="key"
                  value={row.key}
                  onChange={(event) =>
                    updateRow(setParams, row.id, { key: event.target.value })
                  }
                />
                <input
                  placeholder="value"
                  value={row.value}
                  onChange={(event) =>
                    updateRow(setParams, row.id, { value: event.target.value })
                  }
                />
                <button
                  type="button"
                  className="ghost"
                  onClick={() => removeRow(setParams, row.id)}
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              type="button"
              className="ghost"
              onClick={() => addRow(setParams)}
            >
              Add param
            </button>
          </div>
        )}

        {activeTab === "Headers" && (
          <div className="kv-grid">
            {headers.map((row) => (
              <div className="kv-row" key={row.id}>
                <input
                  className="kv-check"
                  type="checkbox"
                  checked={row.enabled}
                  onChange={(event) =>
                    updateRow(setHeaders, row.id, {
                      enabled: event.target.checked,
                    })
                  }
                />
                <input
                  placeholder="Header"
                  value={row.key}
                  onChange={(event) =>
                    updateRow(setHeaders, row.id, { key: event.target.value })
                  }
                />
                <input
                  placeholder="Value"
                  value={row.value}
                  onChange={(event) =>
                    updateRow(setHeaders, row.id, { value: event.target.value })
                  }
                />
                <button
                  type="button"
                  className="ghost"
                  onClick={() => removeRow(setHeaders, row.id)}
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              type="button"
              className="ghost"
              onClick={() => addRow(setHeaders)}
            >
              Add header
            </button>
          </div>
        )}

        {activeTab === "Auth" && (
          <div className="auth-panel">
            <label>
              Auth Type
              <select
                value={authType}
                onChange={(event) =>
                  setAuthType(event.target.value as AuthType)
                }
              >
                <option value="none">None</option>
                <option value="bearer">Bearer Token</option>
                <option value="basic">Basic Auth</option>
              </select>
            </label>
            {authType === "bearer" && (
              <label>
                Token
                <input
                  placeholder="Bearer token"
                  value={bearerToken}
                  onChange={(event) => setBearerToken(event.target.value)}
                />
              </label>
            )}
            {authType === "basic" && (
              <div className="auth-row">
                <label>
                  Username
                  <input
                    placeholder="username"
                    value={basicUser}
                    onChange={(event) => setBasicUser(event.target.value)}
                  />
                </label>
                <label>
                  Password
                  <input
                    type="password"
                    placeholder="password"
                    value={basicPass}
                    onChange={(event) => setBasicPass(event.target.value)}
                  />
                </label>
              </div>
            )}
          </div>
        )}

        {activeTab === "Body" && (
          <div className="body-stack">
            <label className="body-field">
              JSON Body
              <textarea
                rows={6}
                placeholder='{"name": "Jane"}'
                value={body}
                onChange={(event) => setBody(event.target.value)}
                disabled={!methodAllowsBody}
              />
            </label>
            {!methodAllowsBody && (
              <p className="meta-value">
                Body is disabled for {method}. Switch to POST, PUT, PATCH, or
                DELETE.
              </p>
            )}
            <div className="kv-grid">
              {bodyFields.map((row) => (
                <div className="kv-row" key={row.id}>
                  <input
                    className="kv-check"
                    type="checkbox"
                    checked={row.enabled}
                    onChange={(event) =>
                      updateRow(setBodyFields, row.id, {
                        enabled: event.target.checked,
                      })
                    }
                  />
                  <input
                    placeholder="field"
                    value={row.key}
                    onChange={(event) =>
                      updateRow(setBodyFields, row.id, {
                        key: event.target.value,
                      })
                    }
                  />
                  <input
                    placeholder="value"
                    value={row.value}
                    onChange={(event) =>
                      updateRow(setBodyFields, row.id, {
                        value: event.target.value,
                      })
                    }
                  />
                  <button
                    type="button"
                    className="ghost"
                    onClick={() => removeRow(setBodyFields, row.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="ghost"
                onClick={() => addRow(setBodyFields)}
                disabled={!methodAllowsBody}
              >
                Add body field
              </button>
            </div>
          </div>
        )}

        {formError && <p className="form-error">{formError}</p>}
        {error && <p className="form-error">{error}</p>}

        <div className="panel-meta">
          <div>
            <p className="meta-title">Active endpoint</p>
            <p className="meta-value">{activeUrl || "No endpoint yet"}</p>
          </div>
          <div>
            <p className="meta-title">Request method</p>
            <p className="meta-value">{method}</p>
          </div>
          <div>
            <p className="meta-title">Response focus</p>
            <p className="meta-value">First {safeLimit} items</p>
          </div>
        </div>

        <div className="history">
          <div className="history-header">
            <p className="meta-title">History</p>
            <span className="meta-value">{history.length} saved</span>
          </div>
          {history.length === 0 && (
            <p className="history-empty">No history yet.</p>
          )}
          {history.map((item) => (
            <button
              key={item.id}
              type="button"
              className="history-item"
              onClick={() => applyHistory(item)}
            >
              <span className="history-method">{item.method}</span>
              <span className="history-url">{item.url}</span>
              <span className="history-time">{item.createdAt}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="result">
        <div className="result-header">
          <h2>Response preview</h2>
          <div className="result-meta">
            <span>
              Status: {meta.status ?? "-"}
              {meta.statusText ? ` ${meta.statusText}` : ""}
            </span>
            <span>Time: {meta.durationMs ? `${meta.durationMs} ms` : "-"}</span>
            <span>
              Size: {meta.sizeBytes ? `${meta.sizeBytes} bytes` : "-"}
            </span>
          </div>
          <p>
            {activeUrl
              ? "Showing trimmed output for quick scanning."
              : "Send a request to see results."}
          </p>
        </div>
        <div className="code-card">
          {loading && activeUrl && <p>Loading response...</p>}
          {!loading && error && (
            <p>
              Request failed. Check URL, auth, body format, or CORS policy and
              try again.
            </p>
          )}
          {!loading && !error && displayData === null && (
            <p>
              {meta.status
                ? "Request finished with an empty response body."
                : "No data yet. Submit a URL to hit."}
            </p>
          )}
          {!loading && displayData !== null && (
            <pre>{JSON.stringify(displayData, null, 2)}</pre>
          )}
        </div>

        {Object.keys(meta.responseHeaders).length > 0 && (
          <div className="headers-card">
            <p className="meta-title">Response headers</p>
            <pre>{JSON.stringify(meta.responseHeaders, null, 2)}</pre>
          </div>
        )}
      </div>
    </section>
  );
};

export default WorkspacePage;
