/**
 * Data asli dashboard dari gateway: GET /api/v2/console/{me,merchants,apps,invoices}
 * dengan token login Supabase. Hasilnya dipetakan ke tipe yang dipakai
 * komponen dashboard (Merchant, AppItem, Invoice), jadi tampilan tidak berubah.
 */
import type { AppItem, AvatarType, Invoice, Merchant } from "./data";
import { GATEWAY_URL } from "./gateway";
import { supabase } from "./supabase";

export interface ConsoleOrg {
  id: string;
  name: string;
  role: "owner" | "admin" | "developer" | "viewer";
}

export interface ConsoleUser {
  id: string;
  email: string;
}

export interface ConsoleData {
  user: ConsoleUser;
  org: ConsoleOrg;
  merchants: Merchant[];
  apps: AppItem[];
  invoices: Invoice[];
}

export type ConsoleLoad =
  | { status: "ok"; data: ConsoleData }
  | { status: "no_org"; user: ConsoleUser }
  | { status: "error"; message: string };

class ConsoleError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

async function call<T>(path: string, orgId?: string): Promise<T> {
  const { data } = (await supabase?.auth.getSession()) ?? { data: { session: null } };
  const token = data.session?.access_token;
  if (!token) throw new ConsoleError(401, "Sesi login berakhir. Masuk lagi.");
  const headers: Record<string, string> = { Authorization: `Bearer ${token}` };
  if (orgId) headers["X-Org-Id"] = orgId;
  let res: Response;
  try {
    res = await fetch(`${GATEWAY_URL}/api/v2/console/${path}`, { headers, cache: "no-store" });
  } catch {
    throw new ConsoleError(0, "Tidak bisa terhubung ke gateway. Periksa koneksi internetmu.");
  }
  const body = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) throw new ConsoleError(res.status, body.error ?? `Gateway membalas HTTP ${res.status}`);
  return body;
}

const AVATARS: AvatarType[] = ["sophie", "sam", "alex", "maya"];

interface RawMerchant {
  id: string;
  name: string;
  shopee_merchant_id: string;
  store_id: string;
  status: string;
  static_qris_set: boolean;
  updated_at: string;
  apps: { id: string; name: string }[] | null;
}

interface RawApp {
  id: string;
  name: string;
  merchant_id: string;
  client_key: string;
  webhook_url: string;
  created_at: string;
}

interface RawInvoice {
  id: string;
  app_id: string;
  merchant_id: string;
  order_id: string;
  amount: number;
  status: Invoice["status"];
  created_at: string;
  paid_at?: string;
  transaction_id?: string;
}

const toMerchant = (m: RawMerchant, i: number, orgName: string): Merchant => ({
  id: m.id,
  name: m.name || m.id,
  handle: m.shopee_merchant_id ? `ID Shopee ${m.shopee_merchant_id}` : "",
  ownerName: orgName,
  email: "",
  phone: "",
  storeId: m.store_id,
  avatarType: AVATARS[i % AVATARS.length]!,
  status: m.status === "connected" ? "connected" : "needs_login",
  qrisSet: m.static_qris_set,
  segment: "Live",
  connectedAt: m.updated_at,
  shopeeMerchantId: m.shopee_merchant_id,
});

const toApp = (a: RawApp): AppItem => ({
  id: a.id,
  name: a.name,
  merchantId: a.merchant_id,
  mode: "live", // gateway belum membedakan test/live
  keyPreview: "", // gateway hanya menyimpan hash secret key
  clientKey: a.client_key,
  createdAt: a.created_at,
  lastUsedAt: null,
  webhookUrl: a.webhook_url || null,
});

const toInvoice = (v: RawInvoice): Invoice => ({
  id: v.id,
  orderId: v.order_id,
  appId: v.app_id,
  merchantId: v.merchant_id,
  amount: v.amount,
  status: v.status,
  createdAt: v.created_at,
  paidAt: v.paid_at ?? null,
  transactionId: v.transaction_id ?? null,
  mode: "live",
});

/** Muat semua data dashboard untuk org pertama pengguna. */
export async function loadConsole(): Promise<ConsoleLoad> {
  try {
    const me = await call<{ user: ConsoleUser; orgs: ConsoleOrg[] }>("me");
    const org = me.orgs[0];
    if (!org) return { status: "no_org", user: me.user };
    const [ms, as, is] = await Promise.all([
      call<{ merchants: RawMerchant[] }>("merchants", org.id),
      call<{ apps: RawApp[] }>("apps", org.id),
      call<{ invoices: RawInvoice[] }>("invoices?days=60", org.id),
    ]);
    return {
      status: "ok",
      data: {
        user: me.user,
        org,
        merchants: ms.merchants.map((m, i) => toMerchant(m, i, org.name)),
        apps: as.apps.map(toApp),
        invoices: is.invoices.map(toInvoice),
      },
    };
  } catch (err) {
    return { status: "error", message: err instanceof Error ? err.message : "Gagal memuat data." };
  }
}
