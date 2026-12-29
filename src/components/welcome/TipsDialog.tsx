import ArrowForwardOutlinedIcon from "@mui/icons-material/ArrowForwardOutlined";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { FONT_FAMILY_MONO } from "../../constants/api";

interface TipsDialogProps {
  open: boolean;
  onClose: () => void;
  onOpenWorkspace: () => void;
}

const WORKSPACE_TIPS = [
  {
    number: "01",
    title: "Use full endpoint URLs",
    description:
      "Include https:// or http:// (for example https://jsonplaceholder.typicode.com/users or localhost routes).",
  },
  {
    number: "02",
    title: "Slice large JSON arrays",
    description:
      "Set Response count (1–50) to cap array responses like /users or /posts before rendering.",
  },
  {
    number: "03",
    title: "Build requests cleanly",
    description:
      "Switch between Params, Headers, Auth (Bearer or Basic), and Body tabs to customize any call.",
  },
  {
    number: "04",
    title: "Replay saved runs",
    description:
      "Click any item in History to reload its method, URL, headers, auth, body, and limit instantly.",
  },
] as const;

const TipsDialog = ({ open, onClose, onOpenWorkspace }: TipsDialogProps) => {
  const handleOpenWorkspace = () => {
    onClose();
    onOpenWorkspace();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      aria-labelledby="tips-dialog-title"
      slotProps={{
        paper: {
          elevation: 0,
          sx: (theme) => ({
            borderRadius: "10px",
            border: `1px solid ${theme.designTokens.outlineVariant}`,
            bgcolor: theme.designTokens.surfaceContainerLowest,
          }),
        },
      }}
    >
      <DialogTitle
        id="tips-dialog-title"
        sx={{ px: 6, py: 4 }}
      >
        <Stack
          direction="row"
          spacing={3}
          sx={{ alignItems: "center", justifyContent: "space-between" }}
        >
          <Stack direction="row" spacing={3} sx={{ alignItems: "center" }}>
            <Box
              sx={(theme) => ({
                width: 36,
                height: 36,
                borderRadius: "6px",
                bgcolor: theme.designTokens.surfaceContainerLow,
                border: `1px solid ${theme.designTokens.outlineVariant}`,
                color: "primary.main",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              })}
              aria-hidden="true"
            >
              <LightbulbOutlinedIcon sx={{ fontSize: 18 }} />
            </Box>
            <Box>
              <Typography variant="subtitle1" component="span" color="text.primary">
                Workspace shortcuts & tips
              </Typography>
              <Typography
                variant="body2"
                component="p"
                color="text.secondary"
                sx={{ lineHeight: 1.3 }}
              >
                Quick guide for faster API testing
              </Typography>
            </Box>
          </Stack>

          <IconButton
            aria-label="Close tips dialog"
            onClick={onClose}
            size="small"
            sx={{ color: "text.secondary" }}
          >
            <CloseOutlinedIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent dividers sx={{ px: 6, py: 4 }}>
        <Stack component="ul" spacing={3} sx={{ listStyle: "none", p: 0, m: 0 }}>
          {WORKSPACE_TIPS.map((tip) => (
            <Stack
              component="li"
              key={tip.number}
              direction="row"
              spacing={3}
              sx={(theme) => ({
                alignItems: "flex-start",
                p: 3,
                borderRadius: "6px",
                border: `1px solid ${theme.designTokens.outlineVariant}`,
                bgcolor: theme.designTokens.surfaceContainerLow,
              })}
            >
              <Typography
                component="span"
                variant="body2"
                sx={{
                  fontFamily: FONT_FAMILY_MONO,
                  fontWeight: 600,
                  color: "primary.main",
                  flexShrink: 0,
                  mt: "1px",
                }}
              >
                {tip.number}
              </Typography>
              <Box>
                <Typography
                  variant="body1"
                  component="p"
                  color="text.primary"
                  sx={{ fontWeight: 600, mb: 0.5 }}
                >
                  {tip.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {tip.description}
                </Typography>
              </Box>
            </Stack>
          ))}
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 6, py: 3, gap: 2 }}>
        <Button variant="outlined" onClick={onClose}>
          Close
        </Button>
        <Button
          variant="contained"
          color="primary"
          endIcon={<ArrowForwardOutlinedIcon sx={{ fontSize: 18 }} />}
          onClick={handleOpenWorkspace}
        >
          Open workspace
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TipsDialog;
