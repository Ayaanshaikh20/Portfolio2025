import { createRoot } from "react-dom/client";
import "./assets/css/style.css";
import { BrowserRouter } from "react-router";
import Router from "./config/router";
import { ThemeProvider } from "./context/ThemeContext";

createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <BrowserRouter>
      <Router />
    </BrowserRouter>
  </ThemeProvider>
);
