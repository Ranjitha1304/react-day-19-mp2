import React, { useState } from "react";
import Profile from "./components/Profile";
import Settings from "./components/Settings";
import withTheme from "./hoc/withTheme.jsx";

function App() {
  const [theme, setTheme] = useState("light");

  // Wrap components with the chosen theme
  const ThemedProfile = withTheme(Profile, theme);
  const ThemedSettings = withTheme(Settings, theme);

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h1>🎨 Mini Project 2: Themed Components</h1>

      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>

      <ThemedProfile />
      <ThemedSettings />
    </div>
  );
}

export default App;
