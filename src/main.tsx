import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./index.css";
import { AuthProvider } from "./auth/AuthProvider";
import { AuthLinkRedirect, RequireAuth } from "./auth/RequireAuth";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import CheckoutSettings from "./pages/CheckoutSettings";
import PayDemo from "./pages/PayDemo";
import CheckoutPage from "./pages/CheckoutPage";
import LoginPage from "./pages/auth/LoginPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import SetPasswordPage from "./pages/auth/SetPasswordPage";
import RequestAccessPage from "./pages/auth/RequestAccessPage";

import AboutPage from "./pages/AboutPage";
import HowItWorksPage from "./pages/HowItWorksPage";
import SolutionsPage from "./pages/SolutionsPage";

const DocsPage = React.lazy(() => import("./pages/DocsPage"));

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <AuthLinkRedirect />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/tentang" element={<AboutPage />} />
          <Route path="/cara-kerja" element={<HowItWorksPage />} />
          <Route path="/solusi" element={<SolutionsPage />} />
          <Route
            path="/dokumentasi"
            element={
              <React.Suspense fallback={<div className="min-h-screen bg-white" />}>
                <DocsPage />
              </React.Suspense>
            }
          />
          <Route
            path="/dokumentasi/:slug"
            element={
              <React.Suspense fallback={<div className="min-h-screen bg-white" />}>
                <DocsPage />
              </React.Suspense>
            }
          />
          <Route path="/masuk" element={<LoginPage />} />
          <Route path="/lupa-password" element={<ForgotPasswordPage />} />
          <Route path="/atur-password" element={<SetPasswordPage />} />
          <Route path="/minta-akses" element={<RequestAccessPage />} />
          <Route
            path="/dashboard"
            element={
              <RequireAuth>
                <Dashboard />
              </RequireAuth>
            }
          />
          <Route
            path="/dashboard/checkout"
            element={
              <RequireAuth>
                <CheckoutSettings />
              </RequireAuth>
            }
          />
          <Route path="/pay/demo" element={<PayDemo />} />
          <Route path="/i/:token" element={<CheckoutPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>,
);
