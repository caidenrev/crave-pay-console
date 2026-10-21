import React, { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { AuthLayout, Notice, SubmitButton, TextAreaField, TextField } from "../../auth/AuthLayout";
import { useAuth } from "../../auth/AuthProvider";
import { submitAccessRequest } from "../../lib/gateway";

/**
 * Formulir "Minta akses" untuk calon pengguna. Permintaan masuk ke console
 * founder (tab Tim) dan dikirim ke email founder; bila disetujui, pemohon
 * mendapat organisasi sendiri dan undangan lewat email.
 */
export default function RequestAccessPage() {
  const { session } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [reason, setReason] = useState("");
  const [website, setWebsite] = useState(""); // jebakan bot, tersembunyi
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  if (session) return <Navigate to="/dashboard" replace />;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await submitAccessRequest({ name: name.trim(), email: email.trim(), phone: phone.trim(), company: company.trim(), reason: reason.trim(), website });
      setSentTo(email.trim());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mengirim permintaan. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  if (sentTo) {
    return (
      <AuthLayout title="Permintaan terkirim" subtitle="Terima kasih sudah tertarik dengan Crave Pay." aside="login">
        <div className="space-y-4">
          <Notice tone="success">
            Tim kami akan meninjau permintaanmu. Kalau disetujui, undangan untuk membuat password dikirim ke <strong>{sentTo}</strong>.
          </Notice>
          <p className="text-[13.5px] text-[#64748B] leading-relaxed">
            Biasanya kami membalas dalam 1×24 jam kerja. Ada pertanyaan? Tulis ke{" "}
            <a href="mailto:support@craveservices.my.id" className="font-semibold text-[#16325B] hover:underline">
              support@craveservices.my.id
            </a>
            .
          </p>
          <Link
            to="/"
            className="w-full h-14 rounded-2xl text-[15px] font-semibold bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#16325B] inline-flex items-center justify-center transition-colors"
          >
            Kembali ke beranda
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Minta akses Crave Pay"
      subtitle="Ceritakan sedikit tentang usahamu. Kami kirim undangan setelah ditinjau."
      aside="login"
      footer={
        <>
          Sudah punya akun?{" "}
          <Link to="/masuk" className="font-semibold text-[#16325B] hover:underline">
            Masuk
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-4">
        {error && <Notice tone="error">{error}</Notice>}
        <TextField id="ra-name" label="Nama lengkap" value={name} onChange={setName} autoComplete="name" placeholder="Budi Santoso" autoFocus maxLength={80} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField id="ra-email" label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" placeholder="nama@usaha.id" />
          <TextField id="ra-phone" label="No. HP / WhatsApp" type="tel" inputMode="tel" value={phone} onChange={setPhone} autoComplete="tel" placeholder="0812xxxxxxx" maxLength={20} />
        </div>
        <TextField
          id="ra-company"
          label="Nama usaha / aplikasi (opsional)"
          value={company}
          onChange={setCompany}
          autoComplete="organization"
          placeholder="Toko Budi"
          required={false}
          maxLength={100}
        />
        <TextAreaField
          id="ra-reason"
          label="Kebutuhan"
          value={reason}
          onChange={setReason}
          maxLength={1000}
          placeholder="Contoh: mau terima pembayaran QRIS otomatis di aplikasi booking lapangan, sekitar 300 transaksi per bulan."
          hint="Jenis usaha, di mana QRIS akan dipakai, dan perkiraan jumlah transaksi."
        />
        {/* jebakan bot: tidak terlihat dan tidak bisa difokus oleh manusia */}
        <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
          <label htmlFor="ra-website">Website</label>
          <input id="ra-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </div>
        <SubmitButton loading={loading}>Kirim permintaan</SubmitButton>
        <p className="text-[12px] text-[#94A3B8] text-center leading-relaxed">
          Data ini hanya dipakai untuk meninjau permintaan dan menghubungimu soal Crave Pay.
        </p>
      </form>
    </AuthLayout>
  );
}
