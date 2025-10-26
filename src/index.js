import React from "react";
import ReactDOM from "react-dom/client";

// --- BOOTSTRAP IMPORTS (MOVED TO TOP) ---
// Import Bootstrap CSS first
import "bootstrap/dist/css/bootstrap.min.css";
// Import Bootstrap JS (bundle) next
import "bootstrap/dist/js/bootstrap.bundle.min.js";
// --- END BOOTSTRAP IMPORTS ---

// Import your App component LAST
import App from "./App";

// Optional: custom CSS
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  // <React.StrictMode>
  <App />
  // </React.StrictMode>
);

