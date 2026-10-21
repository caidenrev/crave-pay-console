/**
 * Klien endpoint publik gateway untuk halaman bayar / popup checkout.
 * Alamat gateway diatur lewat VITE_GATEWAY_URL (mis. URL preview saat uji).
 */
import { defaultTheme, type CheckoutTheme } from "./checkoutTheme";

export const GATEWAY_URL = String(import.meta.env.VITE_GATEWAY_URL || "https://crave-payment-services-57oz.vercel.app").replace(/\/+$/, "");

/** Bentuk tema yang disimpan gateway (snake_case). */
export interface GatewayTheme {
  display_name?: string;
  logo_text?: string;
  logo_url?: string;
  brand_color?: string;
  appearance?: CheckoutTheme["appearance"];
  corner?: CheckoutTheme["corner"];
  layout?: CheckoutTheme["layout"];
  headline?: string;
  show_timer?: boolean;
  show_wallets?: boolean;
  show_order_id?: boolean;
  show_cancel?: boolean;
}

export interface CheckoutView {
  orderId: string;
  amount: number;
  status: "pending" | "paid" | "expired";
  qrString: string;
  createdAt: number;
  expiresAt: number;
  paidAt: number | null;
  merchantName: string;
  theme: CheckoutTheme;
  /** Tagihan mode test: QR palsu, pembayaran hanya lewat simulasi. */
  test: boolean;
}

export type CheckoutResult = { ok: true; view: CheckoutView } | { ok: false; reason: "not_found" | "unauthorized" | "network" | "server" };

/** Tema gateway digabung ke tema bawaan; isian kosong memakai nilai bawaan. */
export function toTheme(merchantName: string, t: GatewayTheme | null): CheckoutTheme {
  const base = defaultTheme(merchantName || "Crave Pay");
  if (!t) return base;
  return {
    ...base,
    displayName: t.display_name || base.displayName,
    logoText: t.logo_text || base.logoText,
    logoUrl: "", // logo kustom tidak dipakai; kartu bayar memakai logo Crave Pay
    brandColor: t.brand_color || base.brandColor,
    appearance: t.appearance ?? base.appearance,
    corner: t.corner ?? base.corner,
    layout: t.layout ?? base.layout,
    headline: t.headline || base.headline,
    showTimer: t.show_timer ?? base.showTimer,
    showWallets: t.show_wallets ?? base.showWallets,
    showOrderId: t.show_order_id ?? base.showOrderId,
    showCancel: t.show_cancel ?? base.showCancel,
  };
}

/** Tema console → bentuk yang disimpan gateway. */
export function fromTheme(t: CheckoutTheme): GatewayTheme {
  return {
    display_name: t.displayName.trim(),
    logo_text: t.logoText.trim(),
    logo_url: "",
    brand_color: t.brandColor.trim(),
    appearance: t.appearance,
    corner: t.corner,
    layout: t.layout,
    headline: t.headline.trim(),
    show_timer: t.showTimer,
    show_wallets: t.showWallets,
    show_order_id: t.showOrderId,
    show_cancel: t.showCancel,
  };
}

export async function fetchCheckout(token: string, clientKey: string, signal?: AbortSignal): Promise<CheckoutResult> {
  let res: Response;
  try {
    res = await fetch(`${GATEWAY_URL}/api/v2/checkout/${encodeURIComponent(token)}`, {
      headers: { "X-Client-Key": clientKey },
      cache: "no-store",
      signal,
    });
  } catch {
    return { ok: false, reason: "network" };
  }
  if (res.status === 404) return { ok: false, reason: "not_found" };
  if (res.status === 401) return { ok: false, reason: "unauthorized" };
  if (!res.ok) return { ok: false, reason: "server" };
  const j = (await res.json()) as {
    order_id: string;
    amount: number;
    status: CheckoutView["status"];
    qris_string?: string;
    created_at: string;
    expires_at: string;
    paid_at?: string;
    merchant?: { name?: string };
    theme: GatewayTheme | null;
    mode?: "live" | "test";
  };
  const merchantName = j.merchant?.name ?? "";
  return {
    ok: true,
    view: {
      orderId: j.order_id,
      amount: j.amount,
      status: j.status,
      qrString: j.qris_string ?? "",
      createdAt: Date.parse(j.created_at),
      expiresAt: Date.parse(j.expires_at),
      paidAt: j.paid_at ? Date.parse(j.paid_at) : null,
      merchantName,
      theme: toTheme(merchantName, j.theme),
      test: j.mode === "test",
    },
  };
}

export interface AccessRequestInput {
  name: string;
  email: string;
  phone: string;
  company: string;
  reason: string;
  /** Jebakan bot: selalu kosong untuk manusia. */
  website: string;
}

/** Kirim formulir "Minta akses" (publik, tanpa login). Melempar Error berisi pesan dari gateway. */
export async function submitAccessRequest(input: AccessRequestInput): Promise<void> {
  let res: Response;
  try {
    res = await fetch(`${GATEWAY_URL}/api/v2/public/access-requests`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
  } catch {
    throw new Error("Tidak bisa terhubung ke server. Periksa koneksi internetmu.");
  }
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error ?? `Gagal mengirim (HTTP ${res.status})`);
  }
}
