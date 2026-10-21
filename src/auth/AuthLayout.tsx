import React from "react";
import { Link } from "react-router-dom";
import { AlertCircle, CheckCircle2, ChevronLeft, Eye, EyeOff, Loader2 } from "lucide-react";
import { BrandLogoIcon } from "../components/art";

/*
 * Kerangka halaman auth — tata letak sama dengan login Crave POS
 * (panel gradien + kartu putih), dengan logo & palet Crave Pay (navy + biru muda).
 */

/** Panel gradien + kartu putih. Di ponsel panel di atas, kartu naik dari bawah. */
export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
  aside = "request",
}: {
  title: string;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  /** Tautan pojok panel biru: ke halaman minta akses (bawaan) atau kembali ke halaman masuk. */
  aside?: "request" | "login";
}) {
  return (
    <div
      className="relative min-h-screen bg-[#F1F4FA] md:flex md:items-center overflow-x-hidden text-[#0F172A] antialiased"
      style={{ fontFamily: '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, sans-serif' }}
    >
      <Link
        to="/"
        aria-label="Kembali ke beranda"
        className="absolute left-6 top-6 z-50 flex w-8 h-8 items-center justify-center rounded-full bg-white/10 text-white/90 transition-colors hover:bg-white/20"
      >
        <ChevronLeft className="w-5 h-5" />
      </Link>

      {/* Panel merek */}
      <div className="absolute top-0 inset-x-0 h-[45%] md:h-full md:w-1/2 bg-gradient-to-br from-[#0F2547] via-[#16325B] to-[#2F4E8C] md:rounded-r-[3rem] z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#8EC5FF]/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-20 w-48 h-48 bg-[#4C6FE0]/40 rounded-full blur-2xl" />

        <div className="relative z-10 flex flex-col items-center justify-start pt-[60px] md:pt-0 md:items-start md:justify-center h-full px-6 md:px-16 md:-translate-y-12">
          <div className="flex items-center gap-3 md:gap-4">
            <BrandLogoIcon color="#FFFFFF" size={48} />
            <h1 className="text-[34px] md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">Crave Pay</h1>
          </div>
          <p className="hidden md:block mt-6 text-white/75 text-left max-w-sm text-base leading-relaxed font-medium">
            Gateway QRIS untuk toko dan aplikasimu. Kelola merchant, API key, dan transaksi dari satu dashboard.
          </p>

          <div className="absolute top-6 right-6 md:top-auto md:bottom-12 md:left-16 md:right-auto flex items-center gap-3 text-sm pointer-events-auto z-50">
            <span className="hidden sm:inline text-white/85">{aside === "login" ? "Sudah punya akun?" : "Belum punya akun?"}</span>
            <Link
              to={aside === "login" ? "/masuk" : "/minta-akses"}
              className="rounded-full bg-white/20 hover:bg-white/30 text-white h-8 px-4 text-xs font-semibold inline-flex items-center transition-colors"
            >
              {aside === "login" ? "Masuk" : "Minta akses"}
            </Link>
          </div>
        </div>
      </div>

      {/* Kartu form */}
      <div className="w-full max-w-md mx-auto relative z-10 md:w-full md:max-w-2xl xl:max-w-3xl md:ml-[calc(50%-2.5rem)] lg:ml-[calc(50%-3rem)] xl:ml-[calc(50%-6rem)] 2xl:ml-[calc(50%-8rem)] md:mr-10 lg:mr-12 xl:mr-24 2xl:mr-32 mt-[28vh] sm:mt-[32vh] md:mt-0 px-0 sm:px-6 md:px-0">
        <div className="bg-white rounded-t-[2.5rem] md:rounded-3xl shadow-[0_-8px_30px_-15px_rgba(0,0,0,0.1)] md:shadow-[0_30px_60px_-20px_rgba(15,37,71,0.25)] px-6 py-8 sm:px-10 flex flex-col min-h-[70vh] md:min-h-0 md:py-10 animate-fade-in">
          <div className="mb-8">
            <h2 className="text-[28px] font-bold text-[#0F172A] tracking-tight leading-tight">{title}</h2>
            {subtitle && <p className="text-[15px] text-[#64748B] mt-1">{subtitle}</p>}
          </div>
          {children}
          {footer && <div className="mt-8 pt-6 border-t border-[#F1F5F9] text-[13px] text-[#64748B] text-center leading-relaxed">{footer}</div>}
        </div>
      </div>
    </div>
  );
}

const inputBase =
  "w-full h-14 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] px-4 text-[15px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2F4E8C] focus:ring-4 focus:ring-[#8EC5FF]/40 transition-shadow";

function FieldLabel({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="block text-[11px] font-semibold text-[#94A3B8] uppercase tracking-wider ml-1 mb-1">
      {children}
    </label>
  );
}

export function TextField({
  id,
  label,
  type = "text",
  value,
  onChange,
  autoComplete,
  placeholder,
  autoFocus,
  required = true,
  inputMode,
  maxLength,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete?: string;
  placeholder?: string;
  autoFocus?: boolean;
  required?: boolean;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  maxLength?: number;
}) {
  return (
    <div>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <input
        id={id}
        type={type}
        required={required}
        inputMode={inputMode}
        maxLength={maxLength}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder}
        autoFocus={autoFocus}
        className={inputBase}
      />
    </div>
  );
}

/** Kolom teks panjang bergaya sama dengan TextField. */
export function TextAreaField({
  id,
  label,
  value,
  onChange,
  placeholder,
  maxLength,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  maxLength?: number;
  hint?: string;
}) {
  return (
    <div>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <textarea
        id={id}
        required
        rows={4}
        value={value}
        maxLength={maxLength}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-3.5 text-[15px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2F4E8C] focus:ring-4 focus:ring-[#8EC5FF]/40 transition-shadow resize-y min-h-[112px]"
      />
      {hint && <p className="mt-1.5 ml-1 text-[12px] text-[#64748B]">{hint}</p>}
    </div>
  );
}

/** Kolom password dengan tombol tampilkan/sembunyikan. */
export function PasswordField({
  id,
  label,
  value,
  onChange,
  autoComplete,
  autoFocus,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete: string;
  autoFocus?: boolean;
  hint?: string;
}) {
  const [show, setShow] = React.useState(false);
  return (
    <div>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <div className="relative">
        <input
          id={id}
          type={show ? "text" : "password"}
          required
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          autoFocus={autoFocus}
          placeholder="••••••••••••"
          className={`${inputBase} pr-12 ${show ? "" : "tracking-widest"} font-medium`}
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? "Sembunyikan password" : "Tampilkan password"}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#475569] p-1 cursor-pointer"
        >
          {show ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        </button>
      </div>
      {hint && <p className="mt-1.5 ml-1 text-[12px] text-[#64748B]">{hint}</p>}
    </div>
  );
}

export function SubmitButton({ loading, children }: { loading: boolean; children: React.ReactNode }) {
  return (
    <div className="pt-2">
      <button
        type="submit"
        disabled={loading}
        className="w-full h-14 rounded-2xl text-[15px] font-semibold bg-gradient-to-r from-[#16325B] to-[#2F4E8C] hover:from-[#0F2547] hover:to-[#16325B] text-white shadow-xl shadow-[#16325B]/25 transition-all hover:scale-[1.01] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 inline-flex items-center justify-center gap-2"
      >
        {loading && <Loader2 className="w-4 h-4 animate-spin" />}
        {loading ? "Memproses…" : children}
      </button>
    </div>
  );
}

/** Tautan teks di tengah bawah tombol (mis. "Lupa password?"). */
export function CenterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <div className="text-center pt-2">
      <Link to={to} className="text-[13px] font-semibold text-[#64748B] hover:text-[#16325B] transition-colors">
        {children}
      </Link>
    </div>
  );
}

export function Notice({ tone, children }: { tone: "error" | "success"; children: React.ReactNode }) {
  const err = tone === "error";
  const Icon = err ? AlertCircle : CheckCircle2;
  return (
    <div
      role={err ? "alert" : "status"}
      className={`flex items-start gap-2 rounded-2xl px-4 py-3 text-[13px] leading-[1.5] ${err ? "bg-[#FEF2F2] text-[#B91C1C]" : "bg-[#ECFDF5] text-[#047857]"}`}
    >
      <Icon className="w-4 h-4 mt-0.5 flex-shrink-0" />
      <div>{children}</div>
    </div>
  );
}

/** Layar tunggu penuh saat sesi login sedang dimuat. */
export function FullPageSpinner({ label = "Memuat…" }: { label?: string }) {
  return (
    <div className="min-h-screen bg-[#F3F6FA] flex flex-col items-center justify-center gap-3 text-[#334155]">
      <Loader2 className="w-7 h-7 text-[#16325B] animate-spin" />
      <span className="text-[13px] font-semibold">{label}</span>
    </div>
  );
}
