import React, { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { CheckCircle2, Clock3, ShieldCheck, X } from "lucide-react";
import { CORNER_RADIUS, readableOn, type CheckoutTheme } from "../../lib/checkoutTheme";
import { rupiah } from "../../lib/data";

export type CheckoutState = "pending" | "paid" | "expired";

export interface CheckoutInvoice {
  orderId: string;
  amount: number;
  qrString: string;
  /** Waktu berakhir (ms epoch) dan lama berlaku untuk bar sisa waktu. */
  expiresAt: number;
  validForMs: number;
  paidAt?: number;
}

const PALETTE = {
  light: { bg: "#FFFFFF", surface: "#F3F6FA", text: "#0F172A", muted: "#64748B", border: "#E2E8F0" },
  dark: { bg: "#0F172A", surface: "#1E293B", text: "#F8FAFC", muted: "#94A3B8", border: "rgba(255,255,255,0.08)" },
} as const;

const WALLETS = [
  { label: "GoPay", color: "#00AED6" },
  { label: "OVO", color: "#4C3494" },
  { label: "DANA", color: "#118EEA" },
  { label: "ShopeePay", color: "#EE4D2D" },
  { label: "LinkAja", color: "#E82529" },
];

/** Detik tersisa, diperbarui tiap detik. */
function useRemaining(expiresAt: number, active: boolean) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!active) return;
    setNow(Date.now());
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [active, expiresAt]);
  return Math.max(0, expiresAt - now);
}

const mmss = (ms: number) => {
  const s = Math.ceil(ms / 1000);
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};

function MerchantLogo({ theme, onBrand }: { theme: CheckoutTheme; onBrand: string }) {
  return (
    <span
      className="w-9 h-9 rounded-full flex items-center justify-center text-[12.5px] font-extrabold flex-shrink-0 overflow-hidden"
      style={{ background: onBrand === "#FFFFFF" ? "rgba(255,255,255,0.18)" : "rgba(15,23,42,0.08)" }}
    >
      {theme.logoUrl ? <img src={theme.logoUrl} alt="" className="w-full h-full object-cover" /> : theme.logoText}
    </span>
  );
}

/** Tombol utama berwarna brand. */
function BrandButton({ theme, onClick, children }: { theme: CheckoutTheme; onClick?: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full py-3 text-[13px] font-bold transition-opacity hover:opacity-90 cursor-pointer"
      style={{ background: theme.brandColor, color: readableOn(theme.brandColor), borderRadius: CORNER_RADIUS[theme.corner].button }}
    >
      {children}
    </button>
  );
}

/**
 * Kotak pembayaran QRIS yang tampilannya mengikuti tema merchant.
 * Dipakai di halaman bayar (card), popup checkout, dan pratinjau di dashboard.
 */
export function QrisCheckout({
  theme,
  invoice,
  state,
  onCheck,
  onCancel,
  onClose,
  onRetry,
  onDone,
  retryLabel = "Buat QR baru",
  checking = false,
}: {
  theme: CheckoutTheme;
  invoice: CheckoutInvoice;
  state: CheckoutState;
  onCheck?: () => void;
  onCancel?: () => void;
  onClose?: () => void;
  onRetry?: () => void;
  onDone?: () => void;
  /** Teks tombol saat QR kedaluwarsa (halaman bayar asli tidak bisa membuat QR baru sendiri). */
  retryLabel?: string;
  /** Sedang mengecek status ke gateway. */
  checking?: boolean;
}) {
  const pal = PALETTE[theme.appearance];
  const radius = CORNER_RADIUS[theme.corner];
  const onBrand = readableOn(theme.brandColor);
  const remaining = useRemaining(invoice.expiresAt, state === "pending");
  const expired = state === "expired" || (state === "pending" && remaining === 0);

  return (
    <div
      className="w-full max-w-[360px] overflow-hidden border shadow-[0_24px_60px_rgba(15,23,42,0.18)] animate-fade-in"
      style={{ borderRadius: radius.card, background: pal.bg, color: pal.text, borderColor: pal.border, fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      role="dialog"
      aria-label={`Pembayaran ${theme.displayName}`}
    >
      {/* Kepala: identitas merchant + nominal */}
      <div className="px-5 pt-5 pb-5" style={{ background: theme.brandColor, color: onBrand }}>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <MerchantLogo theme={theme} onBrand={onBrand} />
            <div className="min-w-0">
              <div className="text-[14px] font-bold leading-tight truncate">{theme.displayName}</div>
              {theme.showOrderId && <div className="text-[11.5px] font-medium opacity-80 mt-0.5 truncate">Order {invoice.orderId}</div>}
            </div>
          </div>
          {onClose && (
            <button type="button" onClick={onClose} aria-label="Tutup" className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/10 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <div className="mt-5 text-[12px] font-medium opacity-80">Total pembayaran</div>
        <div className="text-[28px] font-extrabold tracking-tight leading-tight tabular-nums">{rupiah(invoice.amount)}</div>
      </div>

      <div className="px-5 py-5">
        {state === "paid" ? (
          <div className="flex flex-col items-center text-center py-4">
            <CheckCircle2 className="w-14 h-14 text-[#22C55E]" />
            <div className="text-[17px] font-extrabold mt-3">Pembayaran berhasil</div>
            <p className="text-[12.5px] mt-1" style={{ color: pal.muted }}>
              Terima kasih! Pesananmu di {theme.displayName} sudah lunas.
            </p>
            <div className="w-full mt-5">
              <BrandButton theme={theme} onClick={onDone}>
                Selesai
              </BrandButton>
            </div>
          </div>
        ) : expired ? (
          <div className="flex flex-col items-center text-center py-4">
            <Clock3 className="w-14 h-14" style={{ color: pal.muted }} />
            <div className="text-[17px] font-extrabold mt-3">QR sudah kedaluwarsa</div>
            <p className="text-[12.5px] mt-1" style={{ color: pal.muted }}>
              Batas waktu pembayaran habis. Buat QR baru untuk melanjutkan.
            </p>
            <div className="w-full mt-5">
              <BrandButton theme={theme} onClick={onRetry}>
                {retryLabel}
              </BrandButton>
            </div>
          </div>
        ) : (
          <>
            <p className="text-center text-[13px] font-semibold">{theme.headline}</p>

            <div className="mt-3 mx-auto w-fit bg-white p-3.5 border border-[#E2E8F0] relative" style={{ borderRadius: radius.inner }}>
              <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-white px-2 text-[11px] font-black italic text-[#E3161D] tracking-tight">QRIS</span>
              <QRCodeSVG value={invoice.qrString} size={188} level="M" marginSize={0} fgColor="#0F172A" />
            </div>

            {theme.showTimer && (
              <div className="mt-4">
                <div className="flex items-center justify-between text-[12px]">
                  <span style={{ color: pal.muted }}>Selesaikan dalam</span>
                  <span className="font-bold tabular-nums">{mmss(remaining)}</span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full overflow-hidden" style={{ background: pal.surface }}>
                  <div
                    className="h-full rounded-full transition-[width] duration-1000 ease-linear"
                    style={{ width: `${(remaining / invoice.validForMs) * 100}%`, background: theme.brandColor }}
                  />
                </div>
              </div>
            )}

            {theme.showWallets && (
              <div className="mt-4">
                <div className="text-[11.5px] mb-2" style={{ color: pal.muted }}>
                  Bisa dibayar dengan
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {WALLETS.map((w) => (
                    <span
                      key={w.label}
                      className="px-2 py-1 text-[10.5px] font-extrabold border"
                      style={{ color: theme.appearance === "dark" ? "#F8FAFC" : w.color, borderColor: pal.border, borderRadius: radius.inner === "4px" ? "4px" : "999px" }}
                    >
                      {w.label}
                    </span>
                  ))}
                  <span className="px-2 py-1 text-[10.5px] font-bold" style={{ color: pal.muted }}>
                    + m-banking
                  </span>
                </div>
              </div>
            )}

            <div className="mt-5 space-y-2">
              <BrandButton theme={theme} onClick={checking ? undefined : onCheck}>
                {checking ? "Mengecek pembayaran…" : "Cek status pembayaran"}
              </BrandButton>
              {theme.showCancel && (
                <button type="button" onClick={onCancel} className="w-full py-2 text-[12.5px] font-semibold cursor-pointer hover:underline" style={{ color: pal.muted }}>
                  Batalkan pembayaran
                </button>
              )}
            </div>
          </>
        )}
      </div>

      <div className="px-5 py-3 border-t flex items-center justify-center gap-1.5 text-[11px]" style={{ borderColor: pal.border, color: pal.muted }}>
        <ShieldCheck className="w-3.5 h-3.5" />
        Diproses aman oleh <b className="font-bold">Crave Pay</b>
      </div>
    </div>
  );
}

/** Latar gelap di belakang popup. `contained` = di dalam bingkai pratinjau, bukan seluruh layar. */
export function CheckoutOverlay({ contained, children }: { contained?: boolean; children: React.ReactNode }) {
  return (
    <div className={`${contained ? "absolute" : "fixed"} inset-0 z-40 bg-[#0F172A]/45 backdrop-blur-[2px] flex p-4 overflow-y-auto`}>
      {/* m-auto memusatkan kartu tanpa memotong bagian atas saat kartu lebih tinggi dari layar */}
      <div className="m-auto w-full flex justify-center">{children}</div>
    </div>
  );
}

/** Tagihan contoh untuk pratinjau dan halaman bayar demo. Isi QR bukan QRIS asli. */
export function demoInvoice(): CheckoutInvoice {
  const validForMs = 10 * 60_000;
  return {
    orderId: "INV-2026-0042",
    amount: 27_500,
    qrString: "CRAVEPAY-DEMO|INV-2026-0042|27500",
    expiresAt: Date.now() + validForMs,
    validForMs,
  };
}
