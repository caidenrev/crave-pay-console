import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./index.css";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import CheckoutSettings from "./pages/CheckoutSettings";
import PayDemo from "./pages/PayDemo";
import CheckoutPage from "./pages/CheckoutPage";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/checkout" element={<CheckoutSettings />} />
        <Route path="/pay/demo" element={<PayDemo />} />
        <Route path="/i/:token" element={<CheckoutPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
