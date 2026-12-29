import type { ReactNode } from "react";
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
              component="img"
              src="/api-hitter-mark.png"
              alt="API Hitter"
              sx={{
                width: 40,
                height: 40,
                objectFit: "contain",
                flexShrink: 0,
                display: "block",
              }}
            />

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
