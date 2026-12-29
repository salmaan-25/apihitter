import { useState } from "react";
import ArrowForwardOutlinedIcon from "@mui/icons-material/ArrowForwardOutlined";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import AppHeader from "../components/layout/AppHeader";
import CapabilitiesStrip from "../components/welcome/CapabilitiesStrip";
import HeroSection from "../components/welcome/HeroSection";
import QuickStartCard from "../components/welcome/QuickStartCard";
import TipsDialog from "../components/welcome/TipsDialog";

interface WelcomePageProps {
  onGetStarted: () => void;
}

const WelcomePage = ({ onGetStarted }: WelcomePageProps) => {
  const [tipsOpen, setTipsOpen] = useState(false);

  const handleOpenTips = () => {
    setTipsOpen(true);
  };

  return (
    <Box
      sx={{
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.default",
      }}
    >
      <AppHeader
        title="API Hitter"
        version="v2.0"
        maxWidth="lg"
        actions={
          <>
            <Button variant="outlined" onClick={handleOpenTips}>
              Open tips
            </Button>
            <Button
              variant="contained"
              color="primary"
              endIcon={<ArrowForwardOutlinedIcon sx={{ fontSize: 18 }} />}
              onClick={onGetStarted}
            >
              Open workspace
            </Button>
          </>
        }
      />

      <Box
        component="main"
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <Container maxWidth="lg" sx={{ px: { xs: 4, sm: 6 }, py: 8 }}>
          <Stack spacing={8}>
            <Grid container spacing={6} sx={{ alignItems: "center" }}>
              <Grid size={{ xs: 12, lg: 5 }}>
                <QuickStartCard onOpenTips={handleOpenTips} />
              </Grid>
              <Grid size={{ xs: 12, lg: 7 }}>
                <HeroSection
                  onGetStarted={onGetStarted}
                  onShowTips={handleOpenTips}
                />
              </Grid>
            </Grid>

            <CapabilitiesStrip />
          </Stack>
        </Container>
      </Box>

      <TipsDialog
        open={tipsOpen}
        onClose={() => setTipsOpen(false)}
        onOpenWorkspace={onGetStarted}
      />
    </Box>
  );
};

export default WelcomePage;
