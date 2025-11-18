// src/theme.js
import { createTheme } from "@mui/material/styles";

export const getDesignTokens = (mode) => ({
  palette: {
    mode,
    primary: { main: "#1976d2" },
    background: {
      default: mode === "dark" ? "#121212" : "#fafafa",
      paper: mode === "dark" ? "#1e1e1e" : "#fff",
    },
  },
});

export const createAppTheme = (mode) => createTheme(getDesignTokens(mode));
