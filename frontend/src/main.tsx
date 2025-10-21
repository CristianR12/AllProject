import React from "react";
import ReactDOM from "react-dom/client";
import "./style.css";
import { LoginInit } from "./pages/Login";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App/>
  </React.StrictMode>
);

