import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import Typography from "@mui/material/Typography";
import { FONT_FAMILY_MONO, REQUEST_TABS } from "../../constants/api";
import type {
  AuthType,
  HttpMethod,
  KeyValueRow,
  RequestTab,
} from "../../types/api";
import MethodBadge from "../common/MethodBadge";
import AuthSection from "./AuthSection";
import BodySection from "./BodySection";
import KeyValueEditor from "./KeyValueEditor";

interface RequestBuilderPanelProps {
  activeTab: RequestTab;
  onTabChange: (tab: RequestTab) => void;
  params: KeyValueRow[];
  headers: KeyValueRow[];
  bodyFields: KeyValueRow[];
  onAddParam: () => void;
  onUpdateParam: (id: string, changes: Partial<KeyValueRow>) => void;
  onRemoveParam: (id: string) => void;
  onAddHeader: () => void;
  onUpdateHeader: (id: string, changes: Partial<KeyValueRow>) => void;
  onRemoveHeader: (id: string) => void;
  onAddBodyField: () => void;
  onUpdateBodyField: (id: string, changes: Partial<KeyValueRow>) => void;
  onRemoveBodyField: (id: string) => void;
  authType: AuthType;
  bearerToken: string;
  basicUser: string;
  basicPass: string;
  onAuthTypeChange: (authType: AuthType) => void;
  onBearerTokenChange: (token: string) => void;
  onBasicUserChange: (user: string) => void;
  onBasicPassChange: (pass: string) => void;
  method: HttpMethod;
  methodAllowsBody: boolean;
  body: string;
  onBodyChange: (value: string) => void;
  formError: string | null;
  error: string | null;
  activeUrl: string;
  safeLimit: number;
}

const RequestBuilderPanel = ({
  activeTab,
  onTabChange,
  params,
  headers,
  bodyFields,
  onAddParam,
  onUpdateParam,
  onRemoveParam,
  onAddHeader,
  onUpdateHeader,
  onRemoveHeader,
  onAddBodyField,
  onUpdateBodyField,
  onRemoveBodyField,
  authType,
  bearerToken,
  basicUser,
  basicPass,
  onAuthTypeChange,
  onBearerTokenChange,
  onBasicUserChange,
  onBasicPassChange,
  method,
  methodAllowsBody,
  body,
  onBodyChange,
  formError,
  error,
  activeUrl,
  safeLimit,
}: RequestBuilderPanelProps) => {
  return (
    <Paper
      variant="outlined"
      component="section"
      sx={{
        p: 4,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 6,
      }}
    >
      <Stack spacing={3}>
        <Typography variant="subtitle1" component="h2" color="text.primary">
          Request builder
        </Typography>

        <Tabs
          value={activeTab}
          onChange={(_event, value: RequestTab) => onTabChange(value)}
          aria-label="Request configuration sections"
        >
          {REQUEST_TABS.map((tab) => (
            <Tab
              key={tab}
              value={tab}
              label={tab}
              id={`tab-${tab.toLowerCase()}`}
              aria-controls={`panel-${tab.toLowerCase()}`}
            />
          ))}
        </Tabs>

        <Box
          role="tabpanel"
          id={`panel-${activeTab.toLowerCase()}`}
          aria-labelledby={`tab-${activeTab.toLowerCase()}`}
          sx={{ pt: 1 }}
        >
          {activeTab === "Params" && (
            <KeyValueEditor
              rows={params}
              keyPlaceholder="key"
              valuePlaceholder="value"
              addLabel="Add param"
              onAdd={onAddParam}
              onUpdate={onUpdateParam}
              onRemove={onRemoveParam}
            />
          )}

          {activeTab === "Headers" && (
            <KeyValueEditor
              rows={headers}
              keyPlaceholder="Header"
              valuePlaceholder="Value"
              addLabel="Add header"
              onAdd={onAddHeader}
              onUpdate={onUpdateHeader}
              onRemove={onRemoveHeader}
            />
          )}

          {activeTab === "Auth" && (
            <AuthSection
              authType={authType}
              bearerToken={bearerToken}
              basicUser={basicUser}
              basicPass={basicPass}
              onAuthTypeChange={onAuthTypeChange}
              onBearerTokenChange={onBearerTokenChange}
              onBasicUserChange={onBasicUserChange}
              onBasicPassChange={onBasicPassChange}
            />
          )}

          {activeTab === "Body" && (
            <BodySection
              method={method}
              methodAllowsBody={methodAllowsBody}
              body={body}
              bodyFields={bodyFields}
              onBodyChange={onBodyChange}
              onAddField={onAddBodyField}
              onUpdateField={onUpdateBodyField}
              onRemoveField={onRemoveBodyField}
            />
          )}
        </Box>

        {formError && <Alert severity="error">{formError}</Alert>}
        {error && <Alert severity="error">{error}</Alert>}
      </Stack>

      <Stack spacing={3}>
        <Divider />
        <Grid container spacing={3}>
          <Grid size={{ xs: 12 }}>
            <Typography
              variant="overline"
              component="p"
              color="text.secondary"
              sx={{ mb: 0.5, letterSpacing: "0.08em" }}
            >
              Active endpoint
            </Typography>
            <Typography
              variant="body2"
              component="p"
              color="text.primary"
              sx={{
                fontFamily: FONT_FAMILY_MONO,
                fontWeight: 500,
                wordBreak: "break-all",
              }}
            >
              {activeUrl || "No endpoint yet"}
            </Typography>
          </Grid>

          <Grid size={{ xs: 6 }}>
            <Typography
              variant="overline"
              component="p"
              color="text.secondary"
              sx={{ mb: 0.5, letterSpacing: "0.08em" }}
            >
              Request method
            </Typography>
            <MethodBadge method={method} />
          </Grid>

          <Grid size={{ xs: 6 }}>
            <Typography
              variant="overline"
              component="p"
              color="text.secondary"
              sx={{ mb: 0.5, letterSpacing: "0.08em" }}
            >
              Response focus
            </Typography>
            <Typography
              variant="body2"
              component="p"
              color="text.primary"
              sx={{ fontVariantNumeric: "tabular-nums" }}
            >
              First {safeLimit} items
            </Typography>
          </Grid>
        </Grid>
      </Stack>
    </Paper>
  );
};

export default RequestBuilderPanel;
