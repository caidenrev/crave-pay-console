import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AuthLayout, Notice, SubmitButton, TextField } from "../../auth/AuthLayout";
import { authErrorText, supabase } from "../../lib/supabase";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setLoading(true);
    setError(null);
    const { error: err } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/atur-password`,
    });
    setLoading(false);
    // Pesan sama untuk email terdaftar maupun tidak, supaya tidak membocorkan daftar akun.
    if (err && !err.message.toLowerCase().includes("not found")) setError(authErrorText(err));
    else setSent(true);
  };

  return (
    <AuthLayout
      title="Lupa password"
      subtitle="Masukkan email akunmu. Kami kirim tautan untuk membuat password baru."
      footer={
        <Link to="/masuk" className="font-semibold text-[#16325B] hover:underline">
          Kembali ke halaman masuk
        </Link>
      }
    >
      {sent ? (
        <Notice tone="success">
          Kalau <b>{email.trim()}</b> terdaftar, tautan untuk membuat password baru sudah dikirim. Periksa juga folder spam.
        </Notice>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          {error && <Notice tone="error">{error}</Notice>}
          <TextField id="email" label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" placeholder="nama@perusahaan.id" autoFocus />
          <SubmitButton loading={loading}>Kirim tautan</SubmitButton>
        </form>
      )}
    </AuthLayout>
  );
}
