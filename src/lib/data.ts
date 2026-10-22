import type { WalletId } from "../components/brands";
/**
 * Data dashboard Crave Pay.
 *
 * Sementara ini memakai DATA CONTOH yang dibuat di browser, supaya tampilan bisa dicoba
 * sebelum backend konsol (login, organisasi, API internal gateway) siap. Semua halaman
 * mengambil data lewat file ini, jadi nanti cukup mengganti data contoh di sini dengan
 * panggilan API sungguhan tanpa mengubah komponen.
 */

export type InvoiceStatus = "paid" | "pending" | "expired";
/** needs_login: sesi Shopee habis sendiri. logged_out: sengaja di-logout dari console. */
export type MerchantStatus = "connected" | "needs_login" | "logged_out";
export type AvatarType = "sophie" | "sam" | "alex" | "maya";
export type Mode = "live" | "test";

export interface Merchant {
  id: string;
  name: string;
  handle: string;
  ownerName: string;
  email: string;
  phone: string;
  storeId: string;
  avatarType: AvatarType;
  /** Penyedia e-wallet merchant (ikon identitas di console). */
  provider?: WalletId;
  status: MerchantStatus;
  qrisSet: boolean;
  segment: "Live" | "Test";
  connectedAt: string;
  /** ID merchant di Shopee Partner (data asli dari gateway). */
  shopeeMerchantId?: string;
}

export interface AppItem {
  id: string;
  name: string;
  merchantId: string;
  mode: Mode;
  /** Secret key (server) hanya disimpan sebagai potongan; key utuh tampil sekali saat dibuat. */
  keyPreview: string;
  /** Client key (publik) untuk popup checkout di browser; aman ditampilkan utuh. */
  clientKey: string;
  createdAt: string;
  lastUsedAt: string | null;
  webhookUrl: string | null;
}

export interface Invoice {
  id: string;
  orderId: string;
  appId: string;
  merchantId: string;
  amount: number;
  status: InvoiceStatus;
  createdAt: string;
  paidAt: string | null;
  transactionId: string | null;
  mode: Mode;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "Owner" | "Admin" | "Developer" | "Viewer";
}

export const organization = {
  name: "Kopi Senja Group",
  owner: { name: "Founder Crave", email: "founder@craveservices.my.id" },
};

export const team: TeamMember[] = [
  { id: "u1", name: "Founder Crave", email: "founder@craveservices.my.id", role: "Owner" },
  { id: "u2", name: "Rina", email: "rina@kopisenja.id", role: "Admin" },
  { id: "u3", name: "Dimas", email: "dimas@kopisenja.id", role: "Developer" },
  { id: "u4", name: "Sari", email: "sari@kopisenja.id", role: "Viewer" },
];

/* ---------------- pembangkit acak yang selalu sama (agar data contoh stabil) ---------------- */
function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const DAY = 86_400_000;
const now = Date.now();
const iso = (ms: number) => new Date(ms).toISOString();

export const initialMerchants: Merchant[] = [
  {
    id: "mch_17190191_22420988",
    name: "Kopi Senja Dago",
    handle: "@kopisenja.dago",
    ownerName: "Rina",
    email: "dago@kopisenja.id",
    phone: "+62 812-8840-1120",
    storeId: "22420988",
    avatarType: "sophie",
    status: "connected",
    qrisSet: true,
    segment: "Live",
    connectedAt: iso(now - 64 * DAY),
  },
  {
    id: "mch_17190191_22420990",
    name: "Kopi Senja Braga",
    handle: "@kopisenja.braga",
    ownerName: "Rina",
    email: "braga@kopisenja.id",
    phone: "+62 811-9402-3319",
    storeId: "22420990",
    avatarType: "sam",
    status: "connected",
    qrisSet: true,
    segment: "Live",
    connectedAt: iso(now - 41 * DAY),
  },
  {
    id: "mch_17190191_22421003",
    name: "Gudang Pusat",
    handle: "@kopisenja.gudang",
    ownerName: "Dimas",
    email: "gudang@kopisenja.id",
    phone: "+62 813-7721-9088",
    storeId: "22421003",
    avatarType: "alex",
    status: "needs_login",
    qrisSet: true,
    segment: "Live",
    connectedAt: iso(now - 30 * DAY),
  },
  {
    id: "mch_test_sandbox",
    name: "Toko Uji Coba",
    handle: "@sandbox",
    ownerName: "Dimas",
    email: "dimas@kopisenja.id",
    phone: "-",
    storeId: "test",
    avatarType: "maya",
    status: "connected",
    qrisSet: true,
    segment: "Test",
    connectedAt: iso(now - 70 * DAY),
  },
];

export const initialApps: AppItem[] = [
  {
    id: "app_booking",
    name: "Booking Lapangan",
    merchantId: "mch_17190191_22420988",
    mode: "live",
    keyPreview: "pgk_live_9f3a…c21e",
    clientKey: "pgk_pub_live_3c8e41a07b52",
    createdAt: iso(now - 40 * DAY),
    lastUsedAt: iso(now - 4 * 60_000),
    webhookUrl: "https://booking.example.id/api/webhooks/crave-pay",
  },
  {
    id: "app_pos",
    name: "Crave POS",
    merchantId: "mch_17190191_22420990",
    mode: "live",
    keyPreview: "pgk_live_51be…08aa",
    clientKey: "pgk_pub_live_e19d0b6c44f3",
    createdAt: iso(now - 38 * DAY),
    lastUsedAt: iso(now - 26 * 60_000),
    webhookUrl: null,
  },
  {
    id: "app_sandbox",
    name: "Booking Lapangan (uji)",
    merchantId: "mch_test_sandbox",
    mode: "test",
    keyPreview: "pgk_test_7d20…ff19",
    clientKey: "pgk_pub_test_a4f7c2913d08",
    createdAt: iso(now - 45 * DAY),
    lastUsedAt: iso(now - 2 * DAY),
    webhookUrl: "https://staging.booking.example.id/api/webhooks/crave-pay",
  },
];

/** ±200 tagihan contoh selama 35 hari terakhir. */
function buildInvoices(): Invoice[] {
  const rnd = seeded(20261019);
  const plans: { appId: string; merchantId: string; prices: number[]; mode: Mode; perDay: number }[] = [
    { appId: "app_booking", merchantId: "mch_17190191_22420988", prices: [150_000, 200_000, 250_000, 120_000], mode: "live", perDay: 3 },
    { appId: "app_pos", merchantId: "mch_17190191_22420990", prices: [18_000, 27_500, 35_000, 42_000, 64_000], mode: "live", perDay: 3 },
    { appId: "app_sandbox", merchantId: "mch_test_sandbox", prices: [1_000, 10_000], mode: "test", perDay: 1 },
  ];
  const out: Invoice[] = [];
  let n = 2000;
  for (let d = 34; d >= 0; d--) {
    for (const p of plans) {
      const count = Math.max(0, Math.round(p.perDay * (0.4 + rnd() * 1.4) * (1 + (34 - d) / 60)));
      for (let i = 0; i < count; i++) {
        const created = now - d * DAY - Math.floor(rnd() * 14 * 3_600_000) - 30 * 60_000;
        const r = rnd();
        const fresh = now - created < 10 * 60_000;
        const status: InvoiceStatus = fresh ? "pending" : r < 0.89 ? "paid" : r < 0.97 ? "expired" : "pending";
        const amount = p.prices[Math.floor(rnd() * p.prices.length)]!;
        n += 1;
        out.push({
          id: `inv_${n.toString(36)}${Math.floor(rnd() * 1e6).toString(36)}`,
          orderId: p.appId === "app_pos" ? `ORD-${8000 + n}` : `INV-${n}`,
          appId: p.appId,
          merchantId: p.merchantId,
          amount,
          status: status === "pending" && !fresh ? "expired" : status,
          createdAt: iso(created),
          paidAt: status === "paid" ? iso(created + Math.floor(20_000 + rnd() * 160_000)) : null,
          transactionId: status === "paid" ? `TX${Math.floor(1e9 + rnd() * 9e9)}` : null,
          mode: p.mode,
        });
      }
    }
  }
  // beberapa tagihan yang benar-benar baru dan masih menunggu
  for (const [i, p] of [plans[1]!, plans[0]!, plans[1]!].entries()) {
    n += 1;
    out.push({
      id: `inv_${n.toString(36)}new${i}`,
      orderId: p.appId === "app_pos" ? `ORD-${8000 + n}` : `INV-${n}`,
      appId: p.appId,
      merchantId: p.merchantId,
      amount: p.prices[i % p.prices.length]!,
      status: "pending",
      createdAt: iso(now - (i + 1) * 90_000),
      paidAt: null,
      transactionId: null,
      mode: p.mode,
    });
  }
  return out.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

export const initialInvoices: Invoice[] = buildInvoices();

/* ---------------------------------- turunan untuk tampilan ---------------------------------- */

export const isLive = (i: Invoice) => i.mode === "live";

export function sumPaid(invoices: Invoice[], from: number, to = now + DAY) {
  return invoices
    .filter((i) => i.status === "paid" && isLive(i))
    .filter((i) => {
      const t = Date.parse(i.paidAt ?? i.createdAt);
      return t >= from && t < to;
    })
    .reduce((s, i) => s + i.amount, 0);
}

export function countPaid(invoices: Invoice[], from: number, to = now + DAY) {
  return invoices.filter((i) => i.status === "paid" && isLive(i) && Date.parse(i.createdAt) >= from && Date.parse(i.createdAt) < to).length;
}

export interface WeekBar {
  id: number;
  week: string;
  month: string;
  amount: number;
  heightPercent: number;
}

/** Volume lunas 5 minggu terakhir (minggu ke-5 = 7 hari terakhir). */
export function weeklyBars(invoices: Invoice[]): WeekBar[] {
  const weeks = [4, 3, 2, 1, 0].map((k, idx) => {
    const to = now - k * 7 * DAY + (k === 0 ? DAY : 0);
    const from = now - (k + 1) * 7 * DAY;
    const start = new Date(from + DAY);
    return {
      id: idx + 1,
      week: k === 0 ? "Minggu ini" : `${k} mgg lalu`,
      month: start.toLocaleDateString("id-ID", { day: "numeric", month: "short" }),
      amount: sumPaid(invoices, from, to),
    };
  });
  const max = Math.max(...weeks.map((w) => w.amount), 1);
  return weeks.map((w) => ({ ...w, heightPercent: Math.max(8, Math.round((w.amount / max) * 85)) }));
}

/** Volume lunas 30 hari per merchant (untuk halaman Merchant). */
export function merchantBars(invoices: Invoice[], merchants: Merchant[]): (WeekBar & { merchantId: string })[] {
  const from = now - 30 * DAY;
  const rows = merchants.map((m, idx) => ({
    id: idx + 1,
    merchantId: m.id,
    week: m.name.replace("Kopi Senja ", "KS "),
    month: m.segment,
    amount: invoices
      .filter((i) => i.merchantId === m.id && i.status === "paid" && Date.parse(i.createdAt) >= from)
      .reduce((s, i) => s + i.amount, 0),
  }));
  const max = Math.max(...rows.map((r) => r.amount), 1);
  return rows.map((r) => ({ ...r, heightPercent: Math.max(8, Math.round((r.amount / max) * 85)) }));
}

export function statusShare(invoices: Invoice[], from: number) {
  const scoped = invoices.filter((i) => isLive(i) && Date.parse(i.createdAt) >= from);
  const total = Math.max(scoped.length, 1);
  const by = (s: InvoiceStatus) => scoped.filter((i) => i.status === s).length;
  return {
    total: scoped.length,
    paid: by("paid") / total,
    pending: by("pending") / total,
    expired: by("expired") / total,
    counts: { paid: by("paid"), pending: by("pending"), expired: by("expired") },
  };
}

export const NOW = now;
export const DAY_MS = DAY;

/* ------------------------------------------ format ------------------------------------------ */

export const rupiah = (n: number) => "Rp" + Math.round(n).toLocaleString("id-ID");
export const rupiahShort = (n: number) =>
  n >= 1_000_000 ? `Rp${(n / 1_000_000).toLocaleString("id-ID", { maximumFractionDigits: 1 })} jt` : rupiah(n);
export const pct = (x: number) => `${(x * 100).toLocaleString("id-ID", { maximumFractionDigits: 1 })}%`;

export function dateTime(isoStr: string) {
  return new Date(isoStr).toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
}
export function dateOnly(isoStr: string) {
  return new Date(isoStr).toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" });
}
export function timeAgo(isoStr: string | null) {
  if (!isoStr) return "belum pernah";
  const s = Math.max(0, (now - Date.parse(isoStr)) / 1000);
  if (s < 60) return "baru saja";
  if (s < 3600) return `${Math.floor(s / 60)} menit lalu`;
  if (s < 86400) return `${Math.floor(s / 3600)} jam lalu`;
  return `${Math.floor(s / 86400)} hari lalu`;
}

function randomHex(byteCount: number) {
  const bytes = new Uint8Array(byteCount);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Secret key acak untuk tampilan "API key baru" di mode contoh. */
export function newDemoKey(mode: Mode) {
  return `pgk_${mode}_${randomHex(24)}`;
}

/** Client key (publik) acak untuk mode contoh. */
export function newDemoClientKey(mode: Mode) {
  return `pgk_pub_${mode}_${randomHex(6)}`;
}
