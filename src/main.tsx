import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import { LangProvider } from "./context/LangContext";
import { DiagnosticProvider } from "./context/DiagnosticContext";
import { UIProvider } from "./context/UIContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <LangProvider>
        <AuthProvider>
          <DiagnosticProvider>
            <UIProvider>
              <App />
            </UIProvider>
          </DiagnosticProvider>
        </AuthProvider>
      </LangProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
