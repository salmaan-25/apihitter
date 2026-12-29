import { useState } from "react";
import WelcomePage from "./pages/WelcomePage";
import WorkspacePage from "./pages/WorkspacePage";

type AppView = "welcome" | "hitter";

function App() {
  const [view, setView] = useState<AppView>("welcome");

  if (view === "hitter") {
    return <WorkspacePage onBack={() => setView("welcome")} />;
  }

  return <WelcomePage onGetStarted={() => setView("hitter")} />;
}

export default App;
