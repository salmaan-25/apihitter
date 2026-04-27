import { useEffect, useState } from "react";

type FetchOptions = {
    method?: string;
    body?: string;
    headers?: Record<string, string>;
    trigger?: number;
};

type FetchMeta = {
    status: number | null;
    statusText: string | null;
    durationMs: number | null;
    sizeBytes: number | null;
    responseHeaders: Record<string, string>;
    contentType: string | null;
};

function useFetch<T>(url: string, options?: FetchOptions) {
    const [data, setdata] = useState<T | null>(null);
    const [loading, setloading] = useState<boolean>(true);
    const [error, seterror] = useState<string | null>(null);
    const [meta, setmeta] = useState<FetchMeta>({
        status: null,
        statusText: null,
        durationMs: null,
        sizeBytes: null,
        responseHeaders: {},
        contentType: null,
    });

    useEffect(() => {
        if (!url) {
            setdata(null);
            seterror(null);
            setloading(false);
            setmeta({
                status: null,
                statusText: null,
                durationMs: null,
                sizeBytes: null,
                responseHeaders: {},
                contentType: null,
            });
            return;
        }

        const controller = new AbortController();

        async function fetchData() {
            try {
                seterror(null);
                setloading(true);
                setdata(null);

                const method = options?.method?.toUpperCase() || "GET";
                const trimmedBody = options?.body?.trim();
                const hasBody = Boolean(trimmedBody && method !== "GET" && method !== "HEAD");
                const requestHeaders = new Headers(options?.headers ?? {});

                if (hasBody && !requestHeaders.has("Content-Type")) {
                    requestHeaders.set("Content-Type", "application/json");
                }

                if (!requestHeaders.has("Accept")) {
                    requestHeaders.set("Accept", "application/json, text/plain, */*");
                }

                const started = performance.now();
                const res = await fetch(url, {
                    method,
                    headers: requestHeaders,
                    body: hasBody ? trimmedBody : undefined,
                    signal: controller.signal,
                });
                const rawText = await res.text();
                const durationMs = Math.round(performance.now() - started);
                const sizeBytes = new TextEncoder().encode(rawText).length;
                let parsed: T | null = null;
                const contentType = res.headers.get("content-type");
                const responseHeaders = Object.fromEntries(res.headers.entries());

                setmeta({
                    status: res.status,
                    statusText: res.statusText,
                    durationMs,
                    sizeBytes,
                    responseHeaders,
                    contentType,
                });

                if (rawText.trim()) {
                    try {
                        parsed = JSON.parse(rawText) as T;
                    } catch {
                        parsed = rawText as T;
                    }
                }

                if (!res.ok) {
                    const detail = typeof parsed === "string" ? parsed : rawText;
                    const snippet = detail?.trim() ? ` - ${detail.slice(0, 160)}` : "";
                    throw new Error(`HTTP ${res.status} ${res.statusText}${snippet}`.trim());
                }

                setdata(parsed);
            } catch (err) {
                if (err instanceof DOMException && err.name === "AbortError") {
                    return;
                }
                if (err instanceof Error) {
                    seterror(err.message);
                    return;
                }
                seterror("Request failed unexpectedly.");
            } finally {
                setloading(false);
            }
        }

        fetchData();

        return () => {
            controller.abort();
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- Requests are intentionally controlled by trigger.
    }, [url, options?.trigger]);

    return { data, loading, error, meta };
}

export default useFetch;