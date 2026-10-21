import React, { useEffect, useRef, useState } from "react";
import { QRCodeCanvas, QRCodeSVG } from "qrcode.react";
import { CheckCircle2, ChevronDown, Clock3, Download, Info, Share2, ShieldCheck, X } from "lucide-react";
import { CORNER_RADIUS, readableOn, type CheckoutTheme } from "../../lib/checkoutTheme";
import { rupiah } from "../../lib/data";
import { BrandLogoIcon } from "../art";
import { QrisLogoWhite, WALLETS, WalletLogo, walletById, type WalletId } from "../brands";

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
  light: { bg: "#FFFFFF", surface: "#F3F6FA", text: "#0F172A", muted: "#64748B", border: "#E2E8F0", chip: "transparent" },
  dark: { bg: "#0F172A", surface: "#1E293B", text: "#F8FAFC", muted: "#94A3B8", border: "rgba(255,255,255,0.08)", chip: "#FFFFFF" },
} as const;

type Method = "qris" | WalletId;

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

const digits = (ms: number) => {
  const s = Math.ceil(ms / 1000);
  return `${String(Math.floor(s / 60)).padStart(2, "0")}${String(s % 60).padStart(2, "0")}`;
};

const deadline = (ms: number) =>
  new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" }).format(ms) +
  " WIB";

/** NMID (National Merchant ID) dari payload QRIS: tag 51, subtag 02. Null untuk QR non-QRIS (mis. mode test). */
export function qrisNmid(payload: string): string | null {
  const read = (s: string) => {
    const out: Record<string, string> = {};
    for (let i = 0; i + 4 <= s.length; ) {
      const tag = s.slice(i, i + 2);
      const len = Number(s.slice(i + 2, i + 4));
      if (!Number.isFinite(len)) return out;
      out[tag] = s.slice(i + 4, i + 4 + len);
      i += 4 + len;
    }
    return out;
  };
  if (!payload.startsWith("000201")) return null;
  const nmid = read(read(payload)["51"] ?? "")["02"];
  return nmid && /^ID[0-9A-Z]{6,}$/.test(nmid) ? nmid : null;
}

/** Logo Crave Pay di samping nama toko (logo toko tidak bisa diganti). */
function MerchantLogo({ theme, size = 36 }: { theme: CheckoutTheme; size?: number }) {
  const dark = theme.appearance === "dark";
  return (
    <span
      className="rounded-full flex items-center justify-center flex-shrink-0 border"
      style={{ width: size, height: size, background: dark ? "#1E293B" : "#EEF1FF", borderColor: dark ? "rgba(255,255,255,0.08)" : "#DCE2FF" }}
      title="Crave Pay"
    >
      <BrandLogoIcon size={Math.round(size * 0.56)} color={dark ? "#8EC5FF" : "#2D3FE7"} />
    </span>
  );
}

/** Tombol utama berwarna brand. */
function BrandButton({ theme, onClick, children, disabled }: { theme: CheckoutTheme; onClick?: () => void; children: React.ReactNode; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="w-full py-3 text-[13.5px] font-bold transition-opacity hover:opacity-90 cursor-pointer disabled:opacity-70 inline-flex items-center justify-center gap-2"
      style={{ background: theme.brandColor, color: readableOn(theme.brandColor), borderRadius: CORNER_RADIUS[theme.corner].button }}
    >
      {children}
    </button>
  );
}

/** Tombol sekunder dengan warna brand tipis. */
function SoftButton({ theme, onClick, children }: { theme: CheckoutTheme; onClick?: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full py-3 text-[13px] font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-opacity hover:opacity-85"
      style={{ background: `${theme.brandColor}1A`, color: theme.appearance === "dark" ? "#F8FAFC" : theme.brandColor, borderRadius: CORNER_RADIUS[theme.corner].button }}
    >
      {children}
    </button>
  );
}

function Radio({ on, color }: { on: boolean; color: string }) {
  return (
    <span className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0" style={{ borderColor: on ? color : "#CBD5E1" }}>
      {on && <span className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />}
    </span>
  );
}

/** Logo di "chip" putih saat tema gelap, supaya wordmark berwarna tetap terbaca. */
function LogoChip({ id, dark, className }: { id: Method; dark: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-md ${dark ? "bg-white px-1.5 py-1" : ""}`}>
      <WalletLogo id={id} className={className} />
    </span>
  );
}

/** Baris identitas toko di bagian atas kartu. */
function MerchantRow({ theme, invoice, onClose, pal }: { theme: CheckoutTheme; invoice: CheckoutInvoice; onClose?: () => void; pal: (typeof PALETTE)["light" | "dark"] }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 min-w-0">
        <MerchantLogo theme={theme} />
        <div className="min-w-0">
          <div className="text-[14px] font-bold leading-tight truncate">{theme.displayName}</div>
          {theme.showOrderId && (
            <div className="text-[11.5px] font-medium mt-0.5 truncate" style={{ color: pal.muted }}>
              Order {invoice.orderId}
            </div>
          )}
        </div>
      </div>
      {onClose && (
        <button type="button" onClick={onClose} aria-label="Tutup" className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer" style={{ background: pal.surface }}>
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

/**
 * Kotak pembayaran QRIS yang tampilannya mengikuti tema merchant.
 * Alur: pilih metode (QRIS / aplikasi e-wallet) → kartu QRIS. Semua metode
 * dibayar lewat QR yang sama; yang berubah hanya petunjuk scan-nya.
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
  variant = "auto",
  contained = false,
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
  /**
   * auto  = layar penuh di ponsel, kartu di tengah mulai tablet (sm) ke atas;
   * sheet = selalu layar penuh; card = selalu kartu (dipakai pratinjau dashboard).
   */
  variant?: CheckoutVariant;
  /** Di dalam bingkai pratinjau: tinggi mengikuti bingkai, bukan layar. */
  contained?: boolean;
}) {
  const pal = PALETTE[theme.appearance];
  const dark = theme.appearance === "dark";
  const radius = CORNER_RADIUS[theme.corner];
  const onBrand = readableOn(theme.brandColor);
  const remaining = useRemaining(invoice.expiresAt, state === "pending");
  const expired = state === "expired" || (state === "pending" && remaining === 0);

  const [method, setMethod] = useState<Method>("qris");
  // tanpa daftar e-wallet, langsung ke QR
  const [step, setStep] = useState<"method" | "qris">(theme.showWallets ? "method" : "qris");
  useEffect(() => {
    if (!theme.showWallets) setStep("qris");
  }, [theme.showWallets]);
  const [details, setDetails] = useState(false);
  const [howTo, setHowTo] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nmid = qrisNmid(invoice.qrString);

  const download = () => {
    const url = canvasRef.current?.toDataURL("image/png");
    if (!url) return;
    const a = document.createElement("a");
    a.href = url;
    a.download = `QRIS-${invoice.orderId}.png`;
    a.click();
  };

  const share = async () => {
    const url = window.location.href;
    const data = { title: `Bayar ${theme.displayName}`, text: `Total ${rupiah(invoice.amount)} lewat QRIS`, url };
    try {
      if (navigator.share) {
        await navigator.share(data);
        return;
      }
      await navigator.clipboard.writeText(url);
      setShareNote("Link pembayaran disalin");
    } catch {
      return; // dibatalkan pengguna
    }
    window.setTimeout(() => setShareNote(null), 2500);
  };

  const full = contained ? "min-h-full" : "min-h-[100dvh]";
  const shellCls = {
    sheet: `w-full ${full}`,
    card: "w-full max-w-[420px] lg:max-w-[440px] max-h-[calc(100dvh-2rem)] overflow-y-auto border rounded-[var(--ck-r)] shadow-[0_24px_60px_rgba(15,23,42,0.18)]",
    auto: `w-full ${full} sm:min-h-0 sm:max-w-[420px] lg:max-w-[440px] sm:max-h-[calc(100dvh-2rem)] sm:overflow-y-auto sm:border sm:rounded-[var(--ck-r)] sm:shadow-[0_24px_60px_rgba(15,23,42,0.18)]`,
  }[variant];
  /** Bilah tombol utama yang menempel di bawah (layar penuh: di atas home bar ponsel). */
  const stickyCls = `sticky bottom-0 z-10 border-t ${variant === "card" ? "" : "pb-[max(0px,env(safe-area-inset-bottom))]"}`;

  const shell = (children: React.ReactNode, bar?: React.ReactNode) => (
    <div
      className={`${shellCls} flex flex-col animate-fade-in`}
      style={{ ["--ck-r" as string]: radius.card, background: pal.bg, color: pal.text, borderColor: pal.border, fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      role="dialog"
      aria-label={`Pembayaran ${theme.displayName}`}
    >
      <div className="flex-1">{children}</div>
      {bar && (
        <div className={stickyCls} style={{ background: pal.bg, borderColor: pal.border }}>
          {bar}
        </div>
      )}
      <div className="px-5 py-3 border-t flex items-center justify-center gap-1.5 text-[11px]" style={{ borderColor: pal.border, color: pal.muted }}>
        <ShieldCheck className="w-3.5 h-3.5" />
        Diproses aman oleh <b className="font-bold">Crave Pay</b>
      </div>
    </div>
  );

  /* ------------------------------------------------ lunas / kedaluwarsa */
  if (state === "paid" || expired) {
    const paid = state === "paid";
    return shell(
      <div className="px-5 pt-5 pb-6">
        <MerchantRow theme={theme} invoice={invoice} onClose={onClose} pal={pal} />
        <div className="flex flex-col items-center text-center pt-7 pb-2">
          {paid ? <CheckCircle2 className="w-14 h-14 text-[#22C55E]" /> : <Clock3 className="w-14 h-14" style={{ color: pal.muted }} />}
          <div className="text-[17px] font-extrabold mt-3">{paid ? "Pembayaran berhasil" : "QR sudah kedaluwarsa"}</div>
          <div className="text-[24px] font-extrabold tracking-tight tabular-nums mt-1">{rupiah(invoice.amount)}</div>
          <p className="text-[12.5px] mt-1" style={{ color: pal.muted }}>
            {paid ? `Terima kasih! Pesananmu di ${theme.displayName} sudah lunas.` : "Batas waktu pembayaran habis. Buat QR baru untuk melanjutkan."}
          </p>
          <div className="w-full mt-6">
            <BrandButton theme={theme} onClick={paid ? onDone : onRetry}>
              {paid ? "Selesai" : retryLabel}
            </BrandButton>
          </div>
        </div>
      </div>,
    );
  }

  /* ------------------------------------------------ langkah 1: pilih metode */
  if (step === "method") {
    const row = (id: Method, title: React.ReactNode, sub: string) => {
      const on = method === id;
      return (
        <button
          type="button"
          key={id}
          onClick={() => setMethod(id)}
          aria-pressed={on}
          className="w-full flex items-center justify-between gap-3 px-3.5 py-3 border text-left cursor-pointer transition-colors"
          style={{ borderRadius: radius.inner, background: on ? `${theme.brandColor}10` : pal.bg, borderColor: on ? theme.brandColor : pal.border }}
        >
          <span className="flex items-center gap-3 min-w-0">
            <span className="w-[86px] flex-shrink-0 flex items-center">
              <LogoChip id={id} dark={dark} className={id === "qris" ? "h-4" : "h-5"} />
            </span>
            <span className="min-w-0">
              <span className="block text-[13px] font-bold truncate">{title}</span>
              <span className="block text-[11px] truncate" style={{ color: pal.muted }}>
                {sub}
              </span>
            </span>
          </span>
          <Radio on={on} color={theme.brandColor} />
        </button>
      );
    };
    return shell(
      <>
        <div className="px-5 pt-5">
          <MerchantRow theme={theme} invoice={invoice} onClose={onClose} pal={pal} />
          <button
            type="button"
            onClick={() => setDetails((v) => !v)}
            className="mt-4 w-full flex items-center justify-between px-4 py-3 cursor-pointer"
            style={{ background: theme.brandColor, color: onBrand, borderRadius: radius.inner }}
            aria-expanded={details}
          >
            <span className="text-[13px] font-semibold">Total</span>
            <span className="flex items-center gap-1.5 text-[15px] font-extrabold tabular-nums">
              {rupiah(invoice.amount)}
              <ChevronDown className={`w-4 h-4 transition-transform ${details ? "rotate-180" : ""}`} />
            </span>
          </button>
          {details && (
            <div className="mt-2 px-4 py-3 text-[12px] space-y-1" style={{ background: pal.surface, borderRadius: radius.inner }}>
              <div className="flex justify-between gap-3">
                <span style={{ color: pal.muted }}>Toko</span>
                <span className="font-semibold truncate">{theme.displayName}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span style={{ color: pal.muted }}>Order</span>
                <span className="font-semibold truncate">{invoice.orderId}</span>
              </div>
              {theme.showTimer && (
                <div className="flex justify-between gap-3">
                  <span style={{ color: pal.muted }}>Bayar sebelum</span>
                  <span className="font-semibold">{deadline(invoice.expiresAt)}</span>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="px-5 pt-5 pb-4">
          <div className="text-[12px] font-bold mb-2" style={{ color: pal.muted }}>
            Metode pembayaran
          </div>
          {row("qris", <>QRIS <span className="ml-1 text-[10px] font-bold px-1.5 py-0.5 rounded-full text-white" style={{ background: theme.brandColor }}>Semua aplikasi</span></>, "E-wallet & mobile banking apa pun")}
          <div className="text-[12px] font-bold mt-4 mb-2" style={{ color: pal.muted }}>
            Bayar dari aplikasi
          </div>
          <div className="space-y-2">{WALLETS.map((w) => row(w.id, w.name, "Scan QRIS dari aplikasi"))}</div>
        </div>
      </>,
      <div className="px-5 py-4 flex items-center justify-between gap-4">
        <div>
          <div className="text-[11.5px]" style={{ color: pal.muted }}>
            Total
          </div>
          <div className="text-[16px] font-extrabold tabular-nums">{rupiah(invoice.amount)}</div>
        </div>
        <div className="w-[160px]">
          <BrandButton theme={theme} onClick={() => setStep("qris")}>
            Lanjutkan
          </BrandButton>
        </div>
      </div>,
    );
  }

  /* ------------------------------------------------ langkah 2: kartu QRIS */
  const wallet = method === "qris" ? null : walletById(method);
  const left = digits(remaining);
  return shell(
    <>
      <div className="px-5 pt-5">
        <MerchantRow theme={theme} invoice={invoice} onClose={onClose} pal={pal} />
      </div>

      {/* batas waktu + petunjuk */}
      <div className="mx-5 mt-4 p-3.5" style={{ background: pal.surface, borderRadius: radius.inner }}>
        {theme.showTimer && (
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[11.5px]" style={{ color: pal.muted }}>
                Selesaikan sebelum
              </div>
              <div className="text-[12.5px] font-bold truncate">{deadline(invoice.expiresAt)}</div>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0" aria-label={`Sisa waktu ${left.slice(0, 2)} menit ${left.slice(2)} detik`}>
              {[0, 1].map((i) => (
                <span key={i} className="w-6 h-8 rounded-md flex items-center justify-center text-[14px] font-extrabold tabular-nums" style={{ background: `${theme.brandColor}1F`, color: dark ? "#F8FAFC" : theme.brandColor }}>
                  {left[i]}
                </span>
              ))}
              <span className="font-extrabold" style={{ color: dark ? "#F8FAFC" : theme.brandColor }}>
                :
              </span>
              {[2, 3].map((i) => (
                <span key={i} className="w-6 h-8 rounded-md flex items-center justify-center text-[14px] font-extrabold tabular-nums" style={{ background: `${theme.brandColor}1F`, color: dark ? "#F8FAFC" : theme.brandColor }}>
                  {left[i]}
                </span>
              ))}
            </div>
          </div>
        )}
        <div className={`flex items-start gap-2 text-[11.5px] leading-snug ${theme.showTimer ? "mt-3 pt-3 border-t" : ""}`} style={{ borderColor: pal.border, color: pal.muted }}>
          <Info className="w-3.5 h-3.5 mt-px flex-shrink-0" />
          {wallet ? wallet.scanHint : "Bisa dibayar dengan e-wallet atau mobile banking apa pun yang mendukung QRIS."}
        </div>
      </div>

      {/* kartu QRIS berwarna brand */}
      <div className="mx-5 mt-4 overflow-hidden" style={{ borderRadius: radius.card }}>
        <div className="px-5 pt-4 pb-10 text-center" style={{ background: theme.brandColor, color: onBrand }}>
          <div className="flex items-center justify-between">
            {onBrand === "#FFFFFF" ? <QrisLogoWhite className="h-4" /> : <WalletLogo id="qris" className="h-4" />}
            <span className="text-[10px] font-bold opacity-80">QR NOMINAL PAS</span>
          </div>
          <div className="mt-3 text-[15px] font-extrabold leading-tight truncate">{theme.displayName}</div>
          <div className="text-[11px] font-medium opacity-80 mt-0.5 truncate">{nmid ? `NMID: ${nmid}` : theme.headline}</div>
          <div className="mt-3 mx-auto w-fit bg-white p-3" style={{ borderRadius: radius.inner }}>
            <QRCodeSVG value={invoice.qrString} size={176} level="M" marginSize={0} fgColor="#0F172A" />
          </div>
        </div>

        {/* lembar bawah */}
        <div className="-mt-6 relative px-4 pt-4 pb-4 border" style={{ background: pal.bg, borderColor: pal.border, borderRadius: `${radius.inner} ${radius.inner} ${radius.card} ${radius.card}` }}>
          <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: pal.border }}>
            <span className="flex items-center gap-2 text-[12.5px] font-bold">
              <LogoChip id={wallet ? wallet.id : "qris"} dark={dark} className={wallet ? "h-4" : "h-3"} />
              {wallet ? "via QRIS" : "QRIS"}
            </span>
            {theme.showWallets && (
              <button type="button" onClick={() => setStep("method")} className="text-[12px] font-bold cursor-pointer hover:underline" style={{ color: dark ? "#93C5FD" : theme.brandColor }}>
                Ganti
              </button>
            )}
          </div>
          <div className="flex items-center justify-between pt-3">
            <span className="text-[13px]" style={{ color: pal.muted }}>
              Total
            </span>
            <span className="text-[18px] font-extrabold tabular-nums">{rupiah(invoice.amount)}</span>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-3">
            <SoftButton theme={theme} onClick={() => void share()}>
              <Share2 className="w-4 h-4" /> Bagikan
            </SoftButton>
            <SoftButton theme={theme} onClick={download}>
              <Download className="w-4 h-4" /> Unduh QR
            </SoftButton>
          </div>
          {shareNote && (
            <p role="status" className="text-center text-[11.5px] font-semibold mt-2" style={{ color: pal.muted }}>
              {shareNote}
            </p>
          )}
        </div>
      </div>

      <div className="px-5 pt-3 pb-4 space-y-2">
        <button type="button" onClick={() => setHowTo((v) => !v)} className="w-full py-1.5 text-[12.5px] font-bold cursor-pointer hover:underline" style={{ color: dark ? "#93C5FD" : theme.brandColor }} aria-expanded={howTo}>
          {howTo ? "Tutup cara bayar" : "Lihat cara bayar"}
        </button>
        {howTo && (
          <ol className="list-decimal pl-5 space-y-1 text-[12px] leading-relaxed" style={{ color: pal.muted }}>
            <li>{wallet ? `Buka aplikasi ${wallet.name}.` : "Buka aplikasi e-wallet atau mobile banking yang mendukung QRIS."}</li>
            <li>Pilih menu Scan / Bayar, lalu arahkan kamera ke QR di atas (atau unggah QR yang sudah diunduh).</li>
            <li>Pastikan nominal {rupiah(invoice.amount)} dan nama {theme.displayName}, lalu bayar.</li>
            <li>Halaman ini otomatis berubah jadi "Pembayaran berhasil" setelah lunas.</li>
          </ol>
        )}
        {theme.showCancel && (
          <button type="button" onClick={onCancel} className="w-full py-1.5 text-[12.5px] font-semibold cursor-pointer hover:underline" style={{ color: pal.muted }}>
            Batalkan pembayaran
          </button>
        )}
      </div>

      {/* sumber gambar untuk tombol Unduh (tidak tampil) */}
      <QRCodeCanvas ref={canvasRef} value={invoice.qrString} size={720} level="M" marginSize={4} bgColor="#FFFFFF" fgColor="#0F172A" style={{ display: "none" }} />
    </>,
    <div className="px-5 py-3.5">
      <BrandButton theme={theme} onClick={checking ? undefined : onCheck} disabled={checking}>
        {checking ? "Mengecek pembayaran…" : "Saya sudah bayar, cek status"}
      </BrandButton>
    </div>,
  );
}

export type CheckoutVariant = "auto" | "sheet" | "card";

/**
 * Latar gelap di belakang popup. `contained` = di dalam bingkai pratinjau, bukan
 * seluruh layar. Di ponsel (auto/sheet) kartu memenuhi layar tanpa jarak.
 */
export function CheckoutOverlay({ contained, variant = "auto", children }: { contained?: boolean; variant?: CheckoutVariant; children: React.ReactNode }) {
  const pad = { auto: "p-0 sm:p-4", sheet: "p-0", card: "p-4" }[variant];
  const inner = { auto: "w-full min-h-full sm:min-h-0 sm:m-auto", sheet: "w-full min-h-full", card: "w-full m-auto" }[variant];
  return (
    <div className={`${contained ? "absolute" : "fixed"} inset-0 z-40 bg-[#0F172A]/45 backdrop-blur-[2px] flex overflow-y-auto ${pad}`}>
      {/* m-auto memusatkan kartu tanpa memotong bagian atas saat kartu lebih tinggi dari layar */}
      <div className={`${inner} flex flex-col items-center`}>{children}</div>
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
