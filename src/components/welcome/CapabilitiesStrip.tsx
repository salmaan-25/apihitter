import DnsOutlinedIcon from "@mui/icons-material/DnsOutlined";
import FilterListOutlinedIcon from "@mui/icons-material/FilterListOutlined";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

const CAPABILITIES = [
  {
    title: "Local & public APIs",
    description:
      "Hit localhost dev servers, staging routes, or public REST endpoints.",
    Icon: DnsOutlinedIcon,
  },
  {
    title: "Response slicing",
    description:
      "Limit long array responses to the exact number of items you need.",
    Icon: FilterListOutlinedIcon,
  },
  {
    title: "Instant replay",
    description:
      "Reload any recent request method and URL from your saved history.",
    Icon: HistoryOutlinedIcon,
  },
] as const;

const CapabilitiesStrip = () => {
  return (
    <Paper variant="outlined" component="article" sx={{ px: 6, py: 4 }}>
      <Grid container spacing={4}>
        {CAPABILITIES.map(({ title, description, Icon }) => (
          <Grid key={title} size={{ xs: 12, md: 4 }}>
            <Stack direction="row" spacing={3} sx={{ alignItems: "flex-start" }}>
              <Icon
                sx={{ fontSize: 20, color: "primary.main", mt: "2px", flexShrink: 0 }}
                aria-hidden="true"
              />
              <Stack spacing={1}>
                <Typography
                  variant="subtitle1"
                  component="h2"
                  color="text.primary"
                >
                  {title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {description}
                </Typography>
              </Stack>
            </Stack>
          </Grid>
        ))}
      </Grid>
    </Paper>
  );
};

export default CapabilitiesStrip;
