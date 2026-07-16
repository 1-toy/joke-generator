import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

import { JokeProvider } from "./context/JokeContext";
import { ThemeProvider } from "./context/ThemeContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider>
      <JokeProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </JokeProvider>
    </ThemeProvider>
  </React.StrictMode>
);