import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import ToastRoot from "./components/Toast/ToastRoot";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ToastRoot
      position="bottom-right"
      maxToasts={5}
      defaultDuration={5000}
      newestOnTop={true}
      pauseOnHover={true}
      pauseOnFocus={true}
    >
      <App />
    </ToastRoot>
  </React.StrictMode>,
);
