import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { App } from "./app";

const documentRoot = document.getElementById("root");
if (!documentRoot) throw new Error("Root element not found");

const root = createRoot(documentRoot);
root.render(
  <StrictMode>
    <App />
  </StrictMode>,
);
