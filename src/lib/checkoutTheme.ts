/**
 * Tampilan checkout QRIS per merchant (mirip "Snap Preferences" di Midtrans).
 *
 * Mode demo: disimpan di localStorage browser. Nanti dipindah ke gateway
 * (tabel checkout_themes per merchant) supaya halaman bayar memakai tema yang sama.
 */
import { useEffect, useState } from "react";

export type CheckoutLayout = "popup" | "card";
export type CheckoutAppearance = "light" | "dark";
export type CheckoutCorner = "sharp" | "rounded" | "pill";

export interface CheckoutTheme {
  displayName: string;
  logoText: string;
  logoUrl: string;
  brandColor: string;
  appearance: CheckoutAppearance;
  corner: CheckoutCorner;
  layout: CheckoutLayout;
  headline: string;
  showTimer: boolean;
  showWallets: boolean;
  showOrderId: boolean;
  showCancel: boolean;
}

export const BRAND_PRESETS = ["#2D3FE7", "#16325B", "#0EA5E9", "#16A34A", "#EA580C", "#E11D48", "#7C3AED", "#0F172A"];

export function defaultTheme(displayName: string): CheckoutTheme {
  return {
    displayName,
    logoText: initials(displayName),
    logoUrl: "",
    brandColor: "#2D3FE7",
    appearance: "light",
    corner: "rounded",
    layout: "popup",
    headline: "Scan QRIS untuk membayar",
    showTimer: true,
    showWallets: true,
    showOrderId: true,
    showCancel: true,
  };
}

export function initials(name: string) {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]!.toUpperCase())
      .join("") || "CP"
  );
}

/** Radius kartu / tombol / kotak QR untuk tiap pilihan sudut. */
export const CORNER_RADIUS: Record<CheckoutCorner, { card: string; button: string; inner: string }> = {
  sharp: { card: "6px", button: "6px", inner: "4px" },
  rounded: { card: "24px", button: "14px", inner: "16px" },
  pill: { card: "32px", button: "999px", inner: "24px" },
};

/** Warna teks yang terbaca di atas `hex` (putih untuk warna gelap). */
export function readableOn(hex: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return "#FFFFFF";
  const n = parseInt(m[1]!, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const lum = 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
  return lum > 0.45 ? "#0F172A" : "#FFFFFF";
}

export function isHexColor(v: string) {
  return /^#[0-9a-f]{6}$/i.test(v.trim());
}

const STORAGE_KEY = "cravepay.checkoutThemes.v1";

function load(): Record<string, CheckoutTheme> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, CheckoutTheme>) : {};
  } catch {
    return {};
  }
}

/** Tema checkout semua merchant + fungsi simpan/reset. */
export function useCheckoutThemes() {
  const [themes, setThemes] = useState<Record<string, CheckoutTheme>>(load);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(themes));
    } catch {
      /* penyimpanan browser tidak tersedia: tema tetap berlaku selama halaman terbuka */
    }
  }, [themes]);

  const themeFor = (merchantId: string, displayName: string) => ({ ...defaultTheme(displayName), ...themes[merchantId] });
  const saveTheme = (merchantId: string, theme: CheckoutTheme) => setThemes((t) => ({ ...t, [merchantId]: theme }));
  const resetTheme = (merchantId: string) =>
    setThemes((t) => {
      const next = { ...t };
      delete next[merchantId];
      return next;
    });

  return { themeFor, saveTheme, resetTheme };
}
