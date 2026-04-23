import React from "react";
import ReactDOM from "react-dom/client";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import App from "./App";
import "./index.css";

const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#081120",
      paper: "#0f1b33"
    },
    primary: { main: "#60a5fa" },
    secondary: { main: "#38bdf8" },
    text: {
      primary: "#eff6ff",
      secondary: "#bfdbfe"
    },
    divider: "rgba(148, 163, 184, 0.16)"
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: ["Roboto", "system-ui", "-apple-system", "Segoe UI", "Arial", "sans-serif"].join(",")
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "rgba(6, 13, 27, 0.78)",
          backdropFilter: "blur(18px)",
          borderBottom: "1px solid rgba(96, 165, 250, 0.14)"
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none"
        }
      }
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: "#09152b"
        }
      }
    }
  }
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
