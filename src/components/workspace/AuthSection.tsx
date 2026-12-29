import Grid from "@mui/material/Grid";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { FONT_FAMILY_MONO } from "../../constants/api";
import type { AuthType } from "../../types/api";

interface AuthSectionProps {
  authType: AuthType;
  bearerToken: string;
  basicUser: string;
  basicPass: string;
  onAuthTypeChange: (authType: AuthType) => void;
  onBearerTokenChange: (token: string) => void;
  onBasicUserChange: (user: string) => void;
  onBasicPassChange: (pass: string) => void;
}

const labelSx = {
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
  fontSize: "0.75rem",
  fontWeight: 500,
} as const;

const AuthSection = ({
  authType,
  bearerToken,
  basicUser,
  basicPass,
  onAuthTypeChange,
  onBearerTokenChange,
  onBasicUserChange,
  onBasicPassChange,
}: AuthSectionProps) => {
  return (
    <Stack spacing={3}>
      <div>
        <Typography component="label" htmlFor="auth-type-select" sx={labelSx}>
          Auth Type
        </Typography>
        <Select
          id="auth-type-select"
          size="small"
          fullWidth
          value={authType}
          onChange={(event) => onAuthTypeChange(event.target.value as AuthType)}
        >
          <MenuItem value="none">None</MenuItem>
          <MenuItem value="bearer">Bearer Token</MenuItem>
          <MenuItem value="basic">Basic Auth</MenuItem>
        </Select>
      </div>

      {authType === "bearer" && (
        <div>
          <Typography
            component="label"
            htmlFor="bearer-token-input"
            sx={labelSx}
          >
            Bearer Token
          </Typography>
          <TextField
            id="bearer-token-input"
            type="password"
            size="small"
            fullWidth
            placeholder="Paste optional token"
            value={bearerToken}
            onChange={(event) => onBearerTokenChange(event.target.value)}
            slotProps={{
              input: {
                sx: monoInputSx,
              },
            }}
          />
        </div>
      )}

      {authType === "basic" && (
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography
              component="label"
              htmlFor="basic-user-input"
              sx={labelSx}
            >
              Username
            </Typography>
            <TextField
              id="basic-user-input"
              size="small"
              fullWidth
              placeholder="username"
              value={basicUser}
              onChange={(event) => onBasicUserChange(event.target.value)}
              slotProps={{
                input: {
                  sx: monoInputSx,
                },
              }}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography
              component="label"
              htmlFor="basic-pass-input"
              sx={labelSx}
            >
              Password
            </Typography>
            <TextField
              id="basic-pass-input"
              type="password"
              size="small"
              fullWidth
              placeholder="password"
              value={basicPass}
              onChange={(event) => onBasicPassChange(event.target.value)}
              slotProps={{
                input: {
                  sx: monoInputSx,
                },
              }}
            />
          </Grid>
        </Grid>
      )}
    </Stack>
  );
};

export default AuthSection;
