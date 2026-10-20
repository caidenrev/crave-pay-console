import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthLayout, CenterLink, FullPageSpinner, Notice, PasswordField, SubmitButton } from "../../auth/AuthLayout";
import { useAuth } from "../../auth/AuthProvider";
import { authErrorText, initialAuthType, supabase } from "../../lib/supabase";

const MIN_LENGTH = 8;

/**
 * Halaman tujuan tautan undangan & reset password. Supabase sudah membuat sesi
 * dari tautan itu; di sini pengguna menetapkan password-nya.
 */
export default function SetPasswordPage() {
  const { session, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const invited = initialAuthType === "invite";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (authLoading) return <FullPageSpinner label="Memeriksa tautan…" />;

  if (!session) {
    return (
      <AuthLayout title="Tautan tidak berlaku" subtitle="Tautan sudah dipakai, kedaluwarsa, atau dibuka di browser lain.">
        <Link
          to="/lupa-password"
          className="w-full h-14 rounded-2xl text-[15px] font-semibold bg-gradient-to-r from-[#16325B] to-[#2F4E8C] hover:from-[#0F2547] hover:to-[#16325B] text-white shadow-xl shadow-[#16325B]/25 transition-all inline-flex items-center justify-center"
        >
          Minta tautan baru
        </Link>
        <CenterLink to="/masuk">Kembali ke halaman masuk</CenterLink>
      </AuthLayout>
    );
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    if (password.length < MIN_LENGTH) return setError(`Password minimal ${MIN_LENGTH} karakter.`);
    if (password !== confirm) return setError("Konfirmasi password tidak sama.");
    setLoading(true);
    setError(null);
    const { error: err } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (err) return setError(authErrorText(err));
    navigate("/dashboard", { replace: true });
  };

  return (
    <AuthLayout
      title={invited ? "Selamat datang di Crave Pay" : "Buat password baru"}
      subtitle={
        <>
          {invited ? "Buat password untuk akun " : "Password baru untuk "}
          <b className="text-[#0F172A]">{session.user.email}</b>.
        </>
      }
    >
      <form onSubmit={submit} className="space-y-4">
        {error && <Notice tone="error">{error}</Notice>}
        <PasswordField id="new-password" label="Password baru" value={password} onChange={setPassword} autoComplete="new-password" autoFocus hint={`Minimal ${MIN_LENGTH} karakter.`} />
        <PasswordField id="confirm-password" label="Ulangi password" value={confirm} onChange={setConfirm} autoComplete="new-password" />
        <SubmitButton loading={loading}>{invited ? "Simpan & masuk" : "Simpan password"}</SubmitButton>
      </form>
    </AuthLayout>
  );
}
