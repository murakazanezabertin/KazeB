import { StrictMode } from "react";
import ReactDOM from "react-dom/client";

import { TranslationProvider, getStoredLanguage } from "./LanguageContext";
import "../../static/vendor/bootstrap/bootstrap.min.css";
import "../../static/css/style.css";
import "./marketplace.css";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TranslationProvider initialLanguage={getStoredLanguage()}>
      <App />
    </TranslationProvider>
  </StrictMode>,
);
