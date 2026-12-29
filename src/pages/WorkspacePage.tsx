import {
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type FormEvent,
  type SetStateAction,
} from "react";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import AppHeader from "../components/layout/AppHeader";
import HistoryPanel from "../components/workspace/HistoryPanel";
import RequestBar from "../components/workspace/RequestBar";
import RequestBuilderPanel from "../components/workspace/RequestBuilderPanel";
import ResponsePreviewPanel from "../components/workspace/ResponsePreviewPanel";
import {
  BODY_ENABLED_METHODS,
  BODY_REQUIRED_METHODS,
  DEFAULT_RESPONSE_LIMIT,
  HISTORY_STORAGE_KEY,
  MAX_HISTORY_ITEMS,
} from "../constants/api";
import useFetch from "../hooks/useFetch";
import type {
  AuthType,
  HistoryItem,
  HttpMethod,
  KeyValueRow,
  RequestTab,
} from "../types/api";
import {
  buildAuthHeader,
  buildBodyFromRows,
  buildKeyValueMap,
  clampLimit,
  createEmptyRow,
  createId,
  normalizeRows,
  sliceDisplayData,
} from "../utils/request";

interface WorkspacePageProps {
  onBack: () => void;
}

const loadInitialHistory = (): HistoryItem[] => {
  try {
    const stored = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored) as HistoryItem[];
    return Array.isArray(parsed) ? parsed.slice(0, MAX_HISTORY_ITEMS) : [];
  } catch {
    return [];
  }
};

const WorkspacePage = ({ onBack }: WorkspacePageProps) => {
  const [inputUrl, setInputUrl] = useState("");
  const [activeUrl, setActiveUrl] = useState("");
  const [limit, setLimit] = useState(DEFAULT_RESPONSE_LIMIT);
  const [formError, setFormError] = useState<string | null>(null);
  const [method, setMethod] = useState<HttpMethod>("GET");
  const [deleteConfirmed, setDeleteConfirmed] = useState(false);
  const [body, setBody] = useState("");
  const [activeTab, setActiveTab] = useState<RequestTab>("Params");
  const [bodyFields, setBodyFields] = useState<KeyValueRow[]>([
    createEmptyRow(),
  ]);
  const [params, setParams] = useState<KeyValueRow[]>([createEmptyRow()]);
  const [headers, setHeaders] = useState<KeyValueRow[]>([createEmptyRow()]);
  const [authType, setAuthType] = useState<AuthType>("none");
  const [bearerToken, setBearerToken] = useState("");
  const [basicUser, setBasicUser] = useState("");
  const [basicPass, setBasicPass] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>(loadInitialHistory);
  const [requestKey, setRequestKey] = useState(0);

  const methodAllowsBody = BODY_ENABLED_METHODS.has(method);
  const methodRequiresBody = BODY_REQUIRED_METHODS.has(method);

  useEffect(() => {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
  }, [history]);

  const authHeader = useMemo(
    () => buildAuthHeader(authType, bearerToken, basicUser, basicPass),
    [authType, bearerToken, basicUser, basicPass],
  );

  const headersObject = useMemo(() => buildKeyValueMap(headers), [headers]);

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

  const safeLimit = clampLimit(limit);

  const displayData = useMemo(
    () => sliceDisplayData(data, safeLimit),
    [data, safeLimit],
  );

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
      const fieldBody = buildBodyFromRows(bodyFields);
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
      ...items.slice(0, MAX_HISTORY_ITEMS - 1),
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
    setFormError(null);
    setRequestKey((value) => value + 1);
  };

  const statusText = loading ? "Fetching" : activeUrl ? "Ready" : "Idle";

  return (
    <Box
      sx={{
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.default",
      }}
    >
      <AppHeader
        title="API Hitter Workspace"
        subtitle="Control center"
        maxWidth="xl"
        actions={
          <>
            <Chip
              variant="outlined"
              label={statusText}
              icon={
                <Box
                  component="span"
                  aria-hidden="true"
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    ml: "8px !important",
                    mr: "-4px !important",
                    bgcolor: loading ? "warning.main" : "success.main",
                  }}
                />
              }
              sx={{ color: "text.primary" }}
            />
            <Button
              variant="outlined"
              startIcon={<ArrowBackOutlinedIcon sx={{ fontSize: 18 }} />}
              onClick={onBack}
            >
              Back to welcome
            </Button>
          </>
        }
      />

      <Container
        component="main"
        maxWidth="xl"
        sx={{
          flex: 1,
          px: { xs: 4, sm: 6 },
          py: 6,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Stack
          component="form"
          onSubmit={handleSubmit}
          noValidate
          spacing={4}
          sx={{ flex: 1 }}
        >
          <RequestBar
            method={method}
            inputUrl={inputUrl}
            limit={limit}
            loading={loading}
            deleteConfirmed={deleteConfirmed}
            onMethodChange={setMethod}
            onUrlChange={setInputUrl}
            onLimitChange={setLimit}
            onDeleteConfirmChange={setDeleteConfirmed}
          />

          <Grid
            container
            spacing={4}
            sx={{ flex: 1, alignItems: "stretch" }}
          >
            <Grid size={{ xs: 12, lg: 3 }}>
              <HistoryPanel history={history} onSelect={applyHistory} />
            </Grid>

            <Grid size={{ xs: 12, lg: 4 }}>
              <RequestBuilderPanel
                activeTab={activeTab}
                onTabChange={setActiveTab}
                params={params}
                headers={headers}
                bodyFields={bodyFields}
                onAddParam={() => addRow(setParams)}
                onUpdateParam={(id, changes) => updateRow(setParams, id, changes)}
                onRemoveParam={(id) => removeRow(setParams, id)}
                onAddHeader={() => addRow(setHeaders)}
                onUpdateHeader={(id, changes) =>
                  updateRow(setHeaders, id, changes)
                }
                onRemoveHeader={(id) => removeRow(setHeaders, id)}
                onAddBodyField={() => addRow(setBodyFields)}
                onUpdateBodyField={(id, changes) =>
                  updateRow(setBodyFields, id, changes)
                }
                onRemoveBodyField={(id) => removeRow(setBodyFields, id)}
                authType={authType}
                bearerToken={bearerToken}
                basicUser={basicUser}
                basicPass={basicPass}
                onAuthTypeChange={setAuthType}
                onBearerTokenChange={setBearerToken}
                onBasicUserChange={setBasicUser}
                onBasicPassChange={setBasicPass}
                method={method}
                methodAllowsBody={methodAllowsBody}
                body={body}
                onBodyChange={setBody}
                formError={formError}
                error={error}
                activeUrl={activeUrl}
                safeLimit={safeLimit}
              />
            </Grid>

            <Grid size={{ xs: 12, lg: 5 }}>
              <ResponsePreviewPanel
                activeUrl={activeUrl}
                loading={loading}
                error={error}
                displayData={displayData}
                meta={meta}
              />
            </Grid>
          </Grid>
        </Stack>
      </Container>
    </Box>
  );
};

export default WorkspacePage;
