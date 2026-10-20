import React from "react";
import { Link } from "react-router-dom";
import { AlertCircle, CheckCircle2, Eye, EyeOff, Loader2 } from "lucide-react";
import { CraveLogo } from "../components/landing/CraveLogo";
import { TileGridBackground } from "../components/landing/TileGridBackground";

/** Kerangka halaman auth: latar ubin landing, logo, dan kartu putih di tengah. */
export function AuthLayout({ title, subtitle, children, footer }: { title: string; subtitle?: React.ReactNode; children: React.ReactNode; footer?: React.ReactNode }) {
  return (
    <main
      className="relative min-h-screen bg-[#F1F4FA] overflow-hidden flex flex-col items-center px-4 py-10 text-[#0F172A] antialiased"
      style={{ fontFamily: '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, sans-serif' }}
    >
      <TileGridBackground variant="light" rows={9} cols={14} />
      <div className="relative z-10 w-full max-w-[420px] flex flex-col items-center gap-7 my-auto">
        <CraveLogo variant="dark" />
        <div className="w-full bg-white rounded-[24px] border border-white shadow-[0_20px_50px_rgba(15,30,70,0.08)] p-7 sm:p-8 animate-fade-in">
          <h1 className="text-[22px] font-bold tracking-[-0.02em]">{title}</h1>
          {subtitle && <p className="text-[13px] text-[#667085] leading-[1.6] mt-1.5">{subtitle}</p>}
          <div className="mt-6">{children}</div>
        </div>
        {footer && <div className="text-[12.5px] text-[#667085] text-center">{footer}</div>}
        <Link to="/" className="text-[12.5px] font-semibold text-[#16325B] hover:underline">
          ← Kembali ke beranda
        </Link>
      </div>
    </main>
  );
}

const inputBase =
  "w-full rounded-[12px] bg-[#F3F6FA] border border-transparent px-3.5 py-3 text-[13.5px] font-medium text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2D3FE7] focus:bg-white transition-colors";

export function TextField({
  id,
  label,
  type = "text",
  value,
  onChange,
  autoComplete,
  placeholder,
  autoFocus,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete?: string;
  placeholder?: string;
  autoFocus?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-[12.5px] font-bold text-[#334155] mb-1.5">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required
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
  label: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  autoComplete: string;
  autoFocus?: boolean;
  hint?: string;
}) {
  const [show, setShow] = React.useState(false);
  return (
    <div>
      <label htmlFor={id} className="block text-[12.5px] font-bold text-[#334155] mb-1.5">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={show ? "text" : "password"}
          required
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          autoFocus={autoFocus}
          className={`${inputBase} pr-11`}
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? "Sembunyikan password" : "Tampilkan password"}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-[8px] text-[#64748B] hover:bg-[#E2E8F0] flex items-center justify-center cursor-pointer"
        >
          {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
      {hint && <p className="mt-1.5 text-[11.5px] text-[#64748B]">{hint}</p>}
    </div>
  );
}

export function SubmitButton({ loading, children }: { loading: boolean; children: React.ReactNode }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="w-full py-3 rounded-[12px] bg-[#2D3FE7] hover:bg-[#1E2FD6] text-white text-[13.5px] font-bold shadow-[0_8px_20px_rgba(45,63,231,0.25)] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
}

export function Notice({ tone, children }: { tone: "error" | "success"; children: React.ReactNode }) {
  const err = tone === "error";
  const Icon = err ? AlertCircle : CheckCircle2;
  return (
    <div
      role={err ? "alert" : "status"}
      className={`flex items-start gap-2 rounded-[12px] px-3.5 py-3 text-[12.5px] leading-[1.5] ${err ? "bg-[#FEF2F2] text-[#B91C1C]" : "bg-[#ECFDF5] text-[#047857]"}`}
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
      <Loader2 className="w-7 h-7 text-[#2D3FE7] animate-spin" />
      <span className="text-[13px] font-semibold">{label}</span>
    </div>
  );
}
