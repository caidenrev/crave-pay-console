import type { InvoiceStatus, Merchant } from "../../lib/data";

export type NavTab = "Ringkasan" | "Merchant" | "Transaksi" | "API Key" | "Analitik";
export type InvoiceFilter = "Menunggu" | "Lunas" | "Kedaluwarsa" | "Semua";
export type MerchantFilter = "Semua" | "Terhubung" | "Perlu Login" | "Tanpa QRIS";
/** Aksi berisiko pada aplikasi yang perlu dikonfirmasi dulu. */
export type KeyAction = "rollSecret" | "rollClient" | "delete";
/** Aksi berisiko pada merchant: logout dari Shopee, atau hapus dari organisasi. */
export type MerchantAction = "disconnect" | "release";

export const NAV_ITEMS: NavTab[] = ["Ringkasan", "Merchant", "Transaksi", "API Key", "Analitik"];
export const INVOICE_FILTERS = ["Menunggu", "Lunas", "Kedaluwarsa", "Semua"] as const;
export const MERCHANT_FILTERS = ["Semua", "Terhubung", "Perlu Login", "Tanpa QRIS"] as const;

export const FILTER_STATUS: Record<InvoiceFilter, InvoiceStatus | null> = {
  Menunggu: "pending",
  Lunas: "paid",
  Kedaluwarsa: "expired",
  Semua: null,
};

export const MERCHANT_STATUS_LABEL: Record<Merchant["status"], string> = {
  connected: "Terhubung",
  needs_login: "Perlu Login",
  pending_otp: "Menunggu OTP",
};

/** Warna segmen grafik: biru, hijau, navy. */
export const SEGMENT_COLORS = ["#2D3FE7", "#22C55E", "#16325B"] as const;
/** Jari-jari luar tiap segmen donut. */
export const SEGMENT_OUTER = [91, 94, 87] as const;

export const TX_PAGE_SIZE = 10;
