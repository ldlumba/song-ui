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
          background:
            "linear-gradient(180deg, rgba(9, 19, 37, 0.92) 0%, rgba(9, 19, 37, 0.78) 100%)",
          backdropFilter: "blur(18px)",
          borderBottom: "1px solid rgba(96, 165, 250, 0.1)",
          boxShadow: "none"
        }
      }
    },
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          minHeight: "100vh"
        },
        "#root": {
          minHeight: "100%"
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
          background:
            "linear-gradient(180deg, rgba(9, 21, 43, 0.98) 0%, rgba(8, 19, 38, 0.96) 100%)"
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
