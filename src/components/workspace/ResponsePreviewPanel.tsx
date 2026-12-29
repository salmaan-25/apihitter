import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { FONT_FAMILY_MONO } from "../../constants/api";
import type { FetchMeta } from "../../types/api";
import { formatPayloadSize } from "../../utils/request";

interface ResponsePreviewPanelProps {
  activeUrl: string;
  loading: boolean;
  error: string | null;
  displayData: unknown;
  meta: FetchMeta;
}

const getStatusChipStyles = (status: number | null) => {
  if (status === null) {
    return (theme: { designTokens: { surfaceContainerLow: string; outlineVariant: string }; palette: { text: { secondary: string } } }) => ({
      bgcolor: theme.designTokens.surfaceContainerLow,
      color: theme.palette.text.secondary,
      border: `1px solid ${theme.designTokens.outlineVariant}`,
    });
  }

  if (status >= 200 && status < 300) {
    return (theme: { designTokens: { successContainer: string; onSuccessContainer: string } }) => ({
      bgcolor: theme.designTokens.successContainer,
      color: theme.designTokens.onSuccessContainer,
      border: "1px solid transparent",
    });
  }

  if (status >= 400) {
    return (theme: { designTokens: { errorContainer: string; onErrorContainer: string } }) => ({
      bgcolor: theme.designTokens.errorContainer,
      color: theme.designTokens.onErrorContainer,
      border: "1px solid transparent",
    });
  }

  return (theme: { designTokens: { warningContainer: string; onWarningContainer: string } }) => ({
    bgcolor: theme.designTokens.warningContainer,
    color: theme.designTokens.onWarningContainer,
    border: "1px solid transparent",
  });
};

const ResponsePreviewPanel = ({
  activeUrl,
  loading,
  error,
  displayData,
  meta,
}: ResponsePreviewPanelProps) => {
  const statusLabel = `Status: ${meta.status ?? "-"}${
    meta.statusText ? ` ${meta.statusText}` : ""
  }`;
  const timeLabel = `Time: ${
    meta.durationMs !== null ? `${meta.durationMs} ms` : "-"
  }`;
  const sizeLabel = `Size: ${formatPayloadSize(meta.sizeBytes)}`;
  const hasResponseHeaders = Object.keys(meta.responseHeaders).length > 0;

  return (
    <Paper
      variant="outlined"
      component="section"
      sx={{
        p: 4,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 3,
      }}
    >
      <Stack
        direction="row"
        spacing={2}
        sx={{
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          rowGap: 2,
        }}
      >
        <Typography variant="subtitle1" component="h2" color="text.primary">
          Response preview
        </Typography>

        <Stack
          direction="row"
          spacing={1}
          sx={{ flexWrap: "wrap", rowGap: 1 }}
        >
          <Chip
            label={statusLabel}
            size="small"
            sx={getStatusChipStyles(meta.status)}
          />
          <Chip
            label={timeLabel}
            size="small"
            variant="outlined"
            sx={{ color: "text.secondary" }}
          />
          <Chip
            label={sizeLabel}
            size="small"
            variant="outlined"
            sx={{ color: "text.secondary" }}
          />
        </Stack>
      </Stack>

      <Typography variant="body2" color="text.secondary">
        {activeUrl
          ? "Showing trimmed output for quick scanning."
          : "Send a request to see results."}
      </Typography>

      <Box
        sx={(theme) => ({
          flex: 1,
          minHeight: 340,
          maxHeight: 520,
          overflow: "auto",
          borderRadius: "8px",
          bgcolor: theme.designTokens.codeSurface,
          color: theme.designTokens.onCodeSurface,
          p: 4,
          fontFamily: FONT_FAMILY_MONO,
          fontSize: "0.75rem",
          lineHeight: 1.5,
        })}
      >
        {loading && activeUrl && (
          <Typography
            component="p"
            sx={(theme) => ({
              fontFamily: FONT_FAMILY_MONO,
              fontSize: "0.75rem",
              color: theme.designTokens.codeMuted,
            })}
          >
            Loading response...
          </Typography>
        )}

        {!loading && error && (
          <Typography
            component="p"
            sx={{
              fontFamily: FONT_FAMILY_MONO,
              fontSize: "0.75rem",
              color: "#FFB4AB",
            }}
          >
            Request failed. Check URL, auth, body format, or CORS policy and try
            again.
          </Typography>
        )}

        {!loading && !error && displayData === null && (
          <Typography
            component="p"
            sx={(theme) => ({
              fontFamily: FONT_FAMILY_MONO,
              fontSize: "0.75rem",
              color: theme.designTokens.codeMuted,
            })}
          >
            {meta.status
              ? "Request finished with an empty response body."
              : "No data yet. Submit a URL to hit."}
          </Typography>
        )}

        {!loading && displayData !== null && (
          <Box
            component="pre"
            sx={{
              m: 0,
              fontFamily: FONT_FAMILY_MONO,
              fontSize: "0.75rem",
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
            }}
          >
            {JSON.stringify(displayData, null, 2)}
          </Box>
        )}
      </Box>

      {hasResponseHeaders && (
        <Box
          sx={(theme) => ({
            p: 3,
            borderRadius: "6px",
            border: `1px solid ${theme.designTokens.outlineVariant}`,
            bgcolor: theme.designTokens.surfaceContainerLow,
          })}
        >
          <Typography
            variant="overline"
            component="p"
            color="text.secondary"
            sx={{ mb: 1, letterSpacing: "0.08em" }}
          >
            Response headers
          </Typography>
          <Box
            component="pre"
            sx={{
              m: 0,
              maxHeight: 180,
              overflow: "auto",
              fontFamily: FONT_FAMILY_MONO,
              fontSize: "0.75rem",
              color: "text.primary",
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
            }}
          >
            {JSON.stringify(meta.responseHeaders, null, 2)}
          </Box>
        </Box>
      )}
    </Paper>
  );
};

export default ResponsePreviewPanel;
