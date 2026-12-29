import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

interface HeroSectionProps {
  onGetStarted: () => void;
  onShowTips: () => void;
}

const HeroSection = ({ onGetStarted, onShowTips }: HeroSectionProps) => {
  return (
    <Stack spacing={4} sx={{ pl: { xs: 0, lg: 4 } }}>
      <Stack spacing={2}>
        <Typography
          variant="overline"
          component="p"
          color="secondary.main"
          sx={{ letterSpacing: "0.08em" }}
        >
          REST client 
        </Typography>
        <Typography
          variant="h1"
          color="text.primary"
          sx={{
            fontSize: { xs: "2rem", md: "2.75rem" },
            lineHeight: { xs: "38px", md: "52px" },
            letterSpacing: { xs: "-0.5px", md: "-0.75px" },
            textWrap: "balance",
          }}
        >
          Test endpoints. Trim the noise.
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ maxWidth: "60ch", textWrap: "pretty" }}
        >
          Paste any endpoint URL, cap array responses to the first N items, and
          inspect formatted JSON without workspace clutter.
        </Typography>
      </Stack>

      <Stack
        direction="row"
        spacing={3}
        sx={{ flexWrap: "wrap", rowGap: 2 }}
      >
        <Button
          variant="contained"
          color="primary"
          size="large"
          onClick={onGetStarted}
        >
          Launch workspace
        </Button>
        <Button
          variant="outlined"
          onClick={onShowTips}
        >
          View shortcuts
        </Button>
      </Stack>
    </Stack>
  );
};

export default HeroSection;
