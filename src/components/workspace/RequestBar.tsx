import LinkOutlinedIcon from "@mui/icons-material/LinkOutlined";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Grid from "@mui/material/Grid";
import InputAdornment from "@mui/material/InputAdornment";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import Select from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import {
  DEFAULT_PLACEHOLDER_URL,
  FONT_FAMILY_MONO,
  MAX_RESPONSE_LIMIT,
  METHODS,
  MIN_RESPONSE_LIMIT,
} from "../../constants/api";
import type { HttpMethod } from "../../types/api";
import { getMethodTone } from "../../utils/request";

interface RequestBarProps {
  method: HttpMethod;
  inputUrl: string;
  limit: number;
  loading: boolean;
  deleteConfirmed: boolean;
  onMethodChange: (method: HttpMethod) => void;
  onUrlChange: (url: string) => void;
  onLimitChange: (limit: number) => void;
  onDeleteConfirmChange: (confirmed: boolean) => void;
}

const fieldLabelSx = {
  display: "block",
  mb: 1,
  color: "text.secondary",
  fontSize: "0.75rem",
  fontWeight: 600,
  lineHeight: "16px",
  letterSpacing: "0.4px",
} as const;

const monoInputSx = {
  fontFamily: FONT_FAMILY_MONO,
  fontSize: "0.8125rem",
  fontWeight: 500,
} as const;

const RequestBar = ({
  method,
  inputUrl,
  limit,
  loading,
  deleteConfirmed,
  onMethodChange,
  onUrlChange,
  onLimitChange,
  onDeleteConfirmChange,
}: RequestBarProps) => {
  return (
    <Stack component="section" aria-label="Request endpoint bar" spacing={2}>
      <Paper variant="outlined" sx={{ p: 4 }}>
        <Grid container spacing={3} sx={{ alignItems: "flex-end" }}>
          <Grid size={{ xs: 12, sm: 4, lg: 2 }}>
            <Typography
              component="label"
              htmlFor="method-select"
              sx={fieldLabelSx}
            >
              HTTP Method
            </Typography>
            <Select
              id="method-select"
              size="small"
              fullWidth
              value={method}
              onChange={(event) =>
                onMethodChange(event.target.value as HttpMethod)
              }
              sx={{
                ...monoInputSx,
                color: `${getMethodTone(method)}.main`,
                "& .MuiSelect-select": {
                  fontWeight: 600,
                },
              }}
            >
              {METHODS.map((item) => (
                <MenuItem
                  key={item}
                  value={item}
                  sx={{
                    fontFamily: FONT_FAMILY_MONO,
                    fontSize: "0.8125rem",
                    fontWeight: 600,
                    color: `${getMethodTone(item)}.main`,
                  }}
                >
                  {item}
                </MenuItem>
              ))}
            </Select>
          </Grid>

          <Grid size={{ xs: 12, sm: 8, lg: 6 }}>
            <Typography
              component="label"
              htmlFor="api-url-input"
              sx={fieldLabelSx}
            >
              API URL
            </Typography>
            <TextField
              id="api-url-input"
              type="url"
              size="small"
              fullWidth
              placeholder={DEFAULT_PLACEHOLDER_URL}
              value={inputUrl}
              onChange={(event) => onUrlChange(event.target.value)}
              slotProps={{
                htmlInput: {
                  inputMode: "url",
                },
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <LinkOutlinedIcon
                        sx={{ fontSize: 18, color: "text.secondary" }}
                      />
                    </InputAdornment>
                  ),
                  sx: monoInputSx,
                },
              }}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6, lg: 2 }}>
            <Typography
              component="label"
              htmlFor="response-count-input"
              sx={fieldLabelSx}
            >
              Response count
            </Typography>
            <TextField
              id="response-count-input"
              type="number"
              size="small"
              fullWidth
              value={Number.isNaN(limit) ? "" : limit}
              onChange={(event) =>
                onLimitChange(Number.parseInt(event.target.value, 10))
              }
              slotProps={{
                htmlInput: {
                  min: MIN_RESPONSE_LIMIT,
                  max: MAX_RESPONSE_LIMIT,
                },
                input: {
                  sx: {
                    ...monoInputSx,
                    fontVariantNumeric: "tabular-nums",
                  },
                },
              }}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6, lg: 2 }}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              disabled={loading}
              startIcon={<SendOutlinedIcon sx={{ fontSize: 18 }} />}
              sx={{ height: 40, whiteSpace: "nowrap" }}
            >
              {loading ? "Sending..." : "Send request"}
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {method === "DELETE" && (
        <Alert
          severity="warning"
          variant="outlined"
          sx={(theme) => ({
            bgcolor: theme.designTokens.warningContainer,
            color: theme.designTokens.onWarningContainer,
            borderColor: "warning.main",
            "& .MuiAlert-icon": {
              color: "warning.main",
              alignItems: "center",
            },
          })}
        >
          <FormControlLabel
            control={
              <Checkbox
                checked={deleteConfirmed}
                onChange={(event) =>
                  onDeleteConfirmChange(event.target.checked)
                }
                sx={{
                  color: "warning.main",
                  "&.Mui-checked": { color: "warning.main" },
                }}
              />
            }
            label="I understand this request can permanently remove data."
            sx={{
              m: 0,
              "& .MuiFormControlLabel-label": {
                fontSize: "0.8125rem",
                fontWeight: 500,
              },
            }}
          />
        </Alert>
      )}
    </Stack>
  );
};

export default RequestBar;
