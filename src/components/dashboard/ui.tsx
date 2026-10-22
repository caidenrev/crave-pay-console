import React, { useState } from "react";
import { CheckCircle2, ChevronRight, Copy, Search, X } from "lucide-react";
import type { InvoiceStatus, Merchant, Mode } from "../../lib/data";
import { MERCHANT_STATUS_LABEL } from "./constants";

/* ------------------------------------ badge ------------------------------------ */

const TONE = {
  green: "bg-[#DCFCE7] text-[#16A34A]",
  amber: "bg-[#FEF3C7] text-[#D97706]",
  gray: "bg-[#F1F5F9] text-[#64748B]",
} as const;

/** Badge status bulat. `tone` menentukan warna. */
export function Badge({ tone, children }: { tone: keyof typeof TONE; children: React.ReactNode }) {
  return <span className={`inline-block ${TONE[tone]} text-[11px] font-bold px-3 py-1 rounded-full whitespace-nowrap`}>{children}</span>;
}

export function StatusPill({ status }: { status: InvoiceStatus }) {
  if (status === "paid") return <Badge tone="green">Lunas</Badge>;
  if (status === "pending") return <Badge tone="amber">Menunggu</Badge>;
  return <Badge tone="gray">Kedaluwarsa</Badge>;
}

export function MerchantStatusPill({ status }: { status: Merchant["status"] }) {
  const tone = status === "connected" ? "green" : status === "logged_out" ? "gray" : "amber";
  return <Badge tone={tone}>{MERCHANT_STATUS_LABEL[status]}</Badge>;
}

export function ModeTag({ mode }: { mode: Mode }) {
  return mode === "live" ? (
    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-[#DCE2FF] text-[#2D3FE7]">LIVE</span>
  ) : (
    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-[#F1F5F9] text-[#64748B]">TEST</span>
  );
}

/** Perubahan persen dibanding periode sebelumnya, hijau naik / merah turun. */
export function Delta({ current, previous, suffix = "" }: { current: number; previous: number; suffix?: string }) {
  if (previous === 0) return <span className="text-[#64748B] font-bold">baru</span>;
  const d = (current - previous) / previous;
  const up = d >= 0;
  return (
    <span className={`${up ? "text-[#22C55E]" : "text-[#EF4444]"} font-bold flex items-center gap-1`}>
      {up ? "+" : "-"} {Math.abs(Math.round(d * 100))}%{suffix} <span className="text-[10px]">{up ? "▲" : "▼"}</span>
    </span>
  );
}

/* ------------------------------------ kontrol ------------------------------------ */

/** Tombol bulat kecil berpanah kanan di pojok kartu. */
export function ChevronButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      aria-label={label}
      onClick={onClick}
      className="w-8 h-8 rounded-full bg-[#F3F6FA] hover:bg-[#E2E8F0] transition-colors flex items-center justify-center text-[#475569] cursor-pointer"
    >
      <ChevronRight className="w-4 h-4 stroke-[2]" />
    </button>
  );
}

/** Baris judul kartu dengan tombol panah opsional. */
export function CardHeader({
  title,
  mb,
  small,
  action,
}: {
  title: React.ReactNode;
  mb: "mb-2" | "mb-4" | "mb-6";
  small?: boolean;
  action?: { label: string; onClick: () => void };
}) {
  return (
    <div className={`flex items-center justify-between ${mb}`}>
      <h2 className={`${small ? "text-[15.5px]" : "text-[16px]"} font-bold text-[#0F172A]`}>{title}</h2>
      {action && <ChevronButton label={action.label} onClick={action.onClick} />}
    </div>
  );
}

export function FilterTabs<T extends string>({
  tabs,
  value,
  onChange,
}: {
  tabs: readonly { label: T; count: number }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="bg-[#F3F6FA] rounded-full p-1 flex items-center flex-wrap gap-1" role="tablist">
      {tabs.map((tab) => {
        const isActive = value === tab.label;
        return (
          <button
            key={tab.label}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.label)}
            className={`px-3 py-1.5 rounded-full text-[12px] flex items-center gap-1.5 transition-all cursor-pointer ${
              isActive ? "bg-[#2D3FE7] text-white font-semibold shadow-sm" : "text-[#334155] hover:text-[#0F172A] font-medium"
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`text-[10px] px-1.5 py-0.5 rounded-full leading-none font-bold ${
                isActive ? "bg-white text-[#0F172A]" : "bg-[#E2E8F0] text-[#64748B]"
              }`}
            >
              {String(tab.count).padStart(2, "0")}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** Kolom pencarian kecil berbentuk pil. */
export function SearchPill({
  id,
  value,
  onChange,
  placeholder,
  ariaLabel,
  className,
  inputWidth,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  ariaLabel: string;
  className: string;
  inputWidth: string;
}) {
  return (
    <div className={`${className} items-center bg-[#F3F6FA] rounded-full px-3 py-1.5 text-[#64748B]`}>
      <Search className="w-3.5 h-3.5 mr-1.5 stroke-[2]" />
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className={`bg-transparent text-[11.5px] font-medium text-[#0F172A] placeholder-[#64748B] focus:outline-none ${inputWidth}`}
      />
    </div>
  );
}

/* ------------------------------------ modal ------------------------------------ */

export function Modal({ title, onClose, children, wide }: { title: React.ReactNode; onClose: () => void; children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="fixed inset-0 z-50 bg-[#0F172A]/40 backdrop-blur-[2px] flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div
        className={`bg-white rounded-[24px] ${wide ? "max-w-[560px]" : "max-w-[460px]"} w-full p-6 card-shadow border border-[#E2E8F0] animate-fade-in max-h-[92vh] overflow-y-auto`}
      >
        <div className="flex items-start justify-between mb-4 gap-3">
          <div className="min-w-0">{title}</div>
          <button
            onClick={onClose}
            aria-label="Tutup"
            className="w-8 h-8 rounded-full bg-[#F3F6FA] hover:bg-[#E2E8F0] flex items-center justify-center text-[#475569] cursor-pointer flex-shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

/** Judul standar modal: heading tebal + keterangan abu-abu. */
export function ModalHeading({ title, subtitle }: { title: React.ReactNode; subtitle: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[17px] font-extrabold text-[#0F172A]">{title}</h3>
      <p className="text-[12.5px] font-medium text-[#64748B]">{subtitle}</p>
    </div>
  );
}

/** Tombol salin kecil untuk satu nilai (mis. client key di tabel). */
export function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1500);
        } catch {
          setCopied(false);
        }
      }}
      className="w-6 h-6 rounded-[7px] hover:bg-[#E2E8F0] text-[#64748B] inline-flex items-center justify-center cursor-pointer flex-shrink-0"
    >
      {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E]" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );
}

export function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="relative">
      <pre className="bg-[#0F172A] text-[#DCE2FF] rounded-[16px] p-4 pr-12 text-[11.5px] leading-relaxed overflow-x-auto font-mono whitespace-pre-wrap break-all">
        {code}
      </pre>
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
          } catch {
            setCopied(false);
          }
        }}
        aria-label="Salin"
        className="absolute top-3 right-3 w-8 h-8 rounded-[10px] bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
      >
        {copied ? <CheckCircle2 className="w-4 h-4 text-[#22C55E]" /> : <Copy className="w-4 h-4" />}
      </button>
    </div>
  );
}
