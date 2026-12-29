import type { ReactNode } from "react";
import ApiOutlinedIcon from "@mui/icons-material/ApiOutlined";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { FONT_FAMILY_MONO } from "../../constants/api";

interface AppHeaderProps {
  title: string;
  subtitle?: string;
  version?: string;
  maxWidth?: "lg" | "xl";
  actions?: ReactNode;
}

const AppHeader = ({
  title,
  subtitle,
  version,
  maxWidth = "lg",
  actions,
}: AppHeaderProps) => {
  return (
    <AppBar>
      <Container maxWidth={maxWidth} sx={{ px: { xs: 4, sm: 6 } }}>
        <Stack
          direction="row"
          spacing={4}
          sx={{
            alignItems: "center",
            justifyContent: "space-between",
            py: 3,
            minHeight: 56,
            flexWrap: "wrap",
            rowGap: 2,
          }}
        >
          <Stack direction="row" spacing={3} sx={{ alignItems: "center" }}>
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: "6px",
                bgcolor: "primary.main",
                color: "primary.contrastText",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
              aria-hidden="true"
            >
              <ApiOutlinedIcon sx={{ fontSize: 20 }} />
            </Box>

            <Box>
              <Stack
                direction="row"
                spacing={2}
                sx={{ alignItems: "baseline" }}
              >
                <Typography
                  variant="subtitle1"
                  component="span"
                  color="text.primary"
                >
                  {title}
                </Typography>
                {version && (
                  <Typography
                    variant="body2"
                    component="span"
                    color="text.secondary"
                    sx={{ fontFamily: FONT_FAMILY_MONO, fontWeight: 500 }}
                  >
                    {version}
                  </Typography>
                )}
              </Stack>
              {subtitle && (
                <Typography
                  variant="body2"
                  component="p"
                  color="text.secondary"
                  sx={{ lineHeight: 1.25 }}
                >
                  {subtitle}
                </Typography>
              )}
            </Box>
          </Stack>

          {actions && (
            <Stack
              direction="row"
              spacing={2}
              component="nav"
              aria-label="Primary actions"
              sx={{ alignItems: "center", flexWrap: "wrap", rowGap: 2 }}
            >
              {actions}
            </Stack>
          )}
        </Stack>
      </Container>
    </AppBar>
  );
};

export default AppHeader;
