import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

const gf = document.getElementById("google-fonts");
if (gf) gf.media = "all";

createRoot(document.getElementById("root")).render(<App />);
