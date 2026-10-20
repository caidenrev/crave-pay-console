import React, { useState } from "react";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { AuthLayout, Notice, PasswordField, SubmitButton, TextField } from "../../auth/AuthLayout";
import { useAuth } from "../../auth/AuthProvider";
import { authErrorText, supabase } from "../../lib/supabase";

/** Hanya izinkan tujuan di dalam situs ini (cegah open redirect lewat ?next=). */
export function safeNext(next: string | null): string {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
}

export default function LoginPage() {
  const { session, configured } = useAuth();
  const [params] = useSearchParams();
  const next = safeNext(params.get("next"));
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(params.get("error") === "link" ? "Tautan email sudah kedaluwarsa atau tidak valid. Minta tautan baru." : null);
  const [loading, setLoading] = useState(false);

  if (session) return <Navigate to={next} replace />;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setLoading(true);
    setError(null);
    const { error: err } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setLoading(false);
    if (err) setError(authErrorText(err)); // sesi baru memicu <Navigate> di atas
  };

  return (
    <AuthLayout
      title="Masuk ke Crave Pay"
      subtitle="Kelola merchant, API key, dan transaksi QRIS-mu."
      footer={
        <>
          Belum punya akun? Akun dibuat lewat undangan.
          <br />
          Hubungi <a href="mailto:support@craveservices.my.id" className="font-semibold text-[#16325B] hover:underline">support@craveservices.my.id</a>
        </>
      }
    >
      {!configured ? (
        <Notice tone="error">Login belum dikonfigurasi (VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY belum diisi).</Notice>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          {error && <Notice tone="error">{error}</Notice>}
          <TextField id="email" label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" placeholder="nama@perusahaan.id" autoFocus />
          <PasswordField
            id="password"
            label={
              <span className="flex items-center justify-between">
                Password
                <Link to="/lupa-password" className="font-semibold text-[#2D3FE7] hover:underline">
                  Lupa password?
                </Link>
              </span>
            }
            value={password}
            onChange={setPassword}
            autoComplete="current-password"
          />
          <SubmitButton loading={loading}>Masuk</SubmitButton>
        </form>
      )}
    </AuthLayout>
  );
}
