import ButtonBase from "@mui/material/ButtonBase";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { FONT_FAMILY_MONO } from "../../constants/api";
import type { HistoryItem } from "../../types/api";
import MethodBadge from "../common/MethodBadge";

interface HistoryPanelProps {
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
}

const HistoryPanel = ({ history, onSelect }: HistoryPanelProps) => {
  return (
    <Paper
      variant="outlined"
      component="aside"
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
        sx={{ alignItems: "center", justifyContent: "space-between" }}
      >
        <Typography
          variant="overline"
          component="h2"
          color="text.secondary"
          sx={{ letterSpacing: "0.08em" }}
        >
          History
        </Typography>
        <Chip
          label={`${history.length} saved`}
          size="small"
          sx={(theme) => ({
            bgcolor: theme.designTokens.surfaceContainerLow,
            color: "text.primary",
          })}
        />
      </Stack>

      <Divider />

      {history.length === 0 ? (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ py: 4, textAlign: "center" }}
        >
          No history yet. Sent requests will appear here for instant replay.
        </Typography>
      ) : (
        <Stack
          spacing={2}
          sx={{
            maxHeight: { lg: 520 },
            overflowY: "auto",
            pr: 0.5,
          }}
        >
          {history.map((item) => (
            <ButtonBase
              key={item.id}
              onClick={() => onSelect(item)}
              sx={(theme) => ({
                display: "flex",
                flexDirection: "column",
                alignItems: "stretch",
                textAlign: "left",
                gap: 1,
                p: 3,
                borderRadius: "6px",
                border: `1px solid ${theme.designTokens.outlineVariant}`,
                bgcolor: theme.designTokens.surfaceContainerLowest,
                transition: "border-color 120ms ease-out, background-color 120ms ease-out",
                "&:hover": {
                  borderColor: theme.palette.primary.main,
                  bgcolor: theme.designTokens.surfaceContainerLow,
                },
                "&:focus-visible": {
                  outline: `2px solid ${theme.palette.primary.main}`,
                  outlineOffset: 1,
                },
              })}
            >
              <Stack
                direction="row"
                spacing={2}
                sx={{ alignItems: "center", justifyContent: "space-between" }}
              >
                <MethodBadge method={item.method} />
                <Typography
                  variant="body2"
                  component="span"
                  color="text.secondary"
                  sx={{
                    fontFamily: FONT_FAMILY_MONO,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {item.createdAt}
                </Typography>
              </Stack>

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
                {item.url}
              </Typography>
            </ButtonBase>
          ))}
        </Stack>
      )}
    </Paper>
  );
};

export default HistoryPanel;
