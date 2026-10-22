import type { InvoiceStatus, Merchant } from "../../lib/data";

export type NavTab = "Ringkasan" | "Merchant" | "Transaksi" | "API Key" | "Analitik" | "Tim";
export type InvoiceFilter = "Menunggu" | "Lunas" | "Kedaluwarsa" | "Semua";
export type MerchantFilter = "Semua" | "Terhubung" | "Perlu Login" | "Terputus" | "Tanpa QRIS";
/** Aksi berisiko pada aplikasi yang perlu dikonfirmasi dulu. */
export type KeyAction = "rollSecret" | "rollClient" | "delete";
/** Aksi berisiko pada merchant: logout dari Shopee, atau hapus dari organisasi. */
export type MerchantAction = "disconnect" | "release";

export const NAV_ITEMS: NavTab[] = ["Ringkasan", "Merchant", "Transaksi", "API Key", "Analitik", "Tim"];

/** Label & penjelasan singkat tiap peran anggota tim. */
export const ROLE_INFO: Record<"owner" | "admin" | "developer" | "viewer", { label: string; hint: string }> = {
  owner: { label: "Owner", hint: "Semua akses, termasuk mengatur owner lain" },
  admin: { label: "Admin", hint: "Kelola merchant, API key, dan anggota (kecuali owner)" },
  developer: { label: "Developer", hint: "Kelola API key & webhook, lihat data" },
  viewer: { label: "Viewer", hint: "Hanya melihat data" },
};
/** Aksi berisiko pada anggota tim: keluarkan orang lain, atau keluar sendiri. */
export type MemberAction = "remove" | "leave";
export const INVOICE_FILTERS = ["Menunggu", "Lunas", "Kedaluwarsa", "Semua"] as const;
export const MERCHANT_FILTERS = ["Semua", "Terhubung", "Perlu Login", "Terputus", "Tanpa QRIS"] as const;

export const FILTER_STATUS: Record<InvoiceFilter, InvoiceStatus | null> = {
  Menunggu: "pending",
  Lunas: "paid",
  Kedaluwarsa: "expired",
  Semua: null,
};

export const MERCHANT_STATUS_LABEL: Record<Merchant["status"], string> = {
  connected: "Terhubung",
  needs_login: "Perlu Login",
  logged_out: "Terputus",
};

/** Warna segmen grafik: biru, hijau, navy. */
export const SEGMENT_COLORS = ["#2D3FE7", "#22C55E", "#16325B"] as const;
/** Jari-jari luar tiap segmen donut. */
export const SEGMENT_OUTER = [91, 94, 87] as const;

export const TX_PAGE_SIZE = 10;
