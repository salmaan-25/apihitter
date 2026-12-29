import { lazy, Suspense, useState } from "react";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import WelcomePage from "./pages/WelcomePage";

const WorkspacePage = lazy(() => import("./pages/WorkspacePage"));

type AppView = "welcome" | "hitter";

const PageFallback = () => (
  <Box
    sx={{
      minHeight: "100svh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      bgcolor: "background.default",
    }}
  >
    <CircularProgress size={28} aria-label="Loading workspace" />
  </Box>
);

function App() {
  const [view, setView] = useState<AppView>("welcome");

  if (view === "hitter") {
    return (
      <Suspense fallback={<PageFallback />}>
        <WorkspacePage onBack={() => setView("welcome")} />
      </Suspense>
    );
  }

  return <WelcomePage onGetStarted={() => setView("hitter")} />;
}

export default App;
