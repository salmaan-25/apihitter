import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { FONT_FAMILY_MONO } from "../../constants/api";

interface QuickStartCardProps {
  onOpenTips: () => void;
}

const QUICK_START_STEPS = [
  {
    number: "01",
    text: "Enter any REST endpoint URL and pick an HTTP method.",
  },
  {
    number: "02",
    text: "Set a response count to keep large JSON arrays readable.",
  },
  {
    number: "03",
    text: "Review formatted output and revisit past runs in History.",
  },
] as const;

const QuickStartCard = ({ onOpenTips }: QuickStartCardProps) => {
  return (
    <Paper
      variant="outlined"
      component="article"
      sx={{
        p: 6,
        display: "flex",
        flexDirection: "column",
        gap: 4,
      }}
    >
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Box
          sx={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            bgcolor: "primary.main",
            flexShrink: 0,
          }}
          aria-hidden="true"
        />
        <Typography variant="subtitle1" component="h2" color="text.primary">
          Quick start
        </Typography>
      </Stack>

      <Stack component="ol" spacing={3} sx={{ listStyle: "none", p: 0, m: 0 }}>
        {QUICK_START_STEPS.map((step) => (
          <Stack
            component="li"
            key={step.number}
            direction="row"
            spacing={3}
            sx={{ alignItems: "flex-start" }}
          >
            <Typography
              component="span"
              variant="body2"
              sx={{
                fontFamily: FONT_FAMILY_MONO,
                fontWeight: 500,
                color: "primary.main",
                flexShrink: 0,
                mt: "1px",
              }}
            >
              {step.number}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {step.text}
            </Typography>
          </Stack>
        ))}
      </Stack>

      <Divider />

      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "space-between" }}
      >
        <Typography variant="body2" color="text.secondary">
          No account or setup needed
        </Typography>
        <Button
          variant="outlined"
          size="small"
          onClick={onOpenTips}
          startIcon={<LightbulbOutlinedIcon sx={{ fontSize: 16 }} />}
          sx={{ color: "primary.main", whiteSpace: "nowrap" }}
        >
          Quick tips
        </Button>
      </Stack>
    </Paper>
  );
};

export default QuickStartCard;
