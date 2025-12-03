import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./pages/Home";
import PredictionPage from "./pages/PredictionPage";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/predict" element={<PredictionPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
