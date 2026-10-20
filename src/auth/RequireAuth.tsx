import React, { useEffect } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { initialAuthError, initialAuthType } from "../lib/supabase";
import { FullPageSpinner } from "./AuthLayout";
import { useAuth } from "./AuthProvider";

/** Rute yang hanya bisa dibuka setelah login; selain itu diarahkan ke /masuk?next=…. */
export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { session, loading } = useAuth();
  const location = useLocation();
  if (loading) return <FullPageSpinner />;
  if (!session) {
    const next = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/masuk?next=${next}`} replace />;
  }
  return <>{children}</>;
}

/**
 * Tautan dari email Supabase (undangan / reset password) bisa mendarat di
 * halaman mana pun (Site URL). Arahkan ke halaman yang tepat sekali saat dimuat.
 */
export function AuthLinkRedirect() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  useEffect(() => {
    if (initialAuthError) {
      navigate("/masuk?error=link", { replace: true });
    } else if ((initialAuthType === "invite" || initialAuthType === "recovery") && pathname !== "/atur-password") {
      navigate("/atur-password", { replace: true });
    } else if (initialAuthType === "signup" || initialAuthType === "magiclink") {
      navigate("/dashboard", { replace: true });
    }
    // sengaja hanya sekali, saat halaman pertama dimuat
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}
