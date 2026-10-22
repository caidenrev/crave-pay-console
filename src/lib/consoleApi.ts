/**
 * Data asli dashboard dari gateway: GET /api/v2/console/{me,merchants,apps,invoices}
 * dengan token login Supabase. Hasilnya dipetakan ke tipe yang dipakai
 * komponen dashboard (Merchant, AppItem, Invoice), jadi tampilan tidak berubah.
 */
import type { AppItem, AvatarType, Invoice, Merchant, Mode } from "./data";
import { GATEWAY_URL, type GatewayTheme } from "./gateway";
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
  /** Semua organisasi pengguna (untuk berpindah organisasi). */
  orgs: ConsoleOrg[];
  /** Merchant sandbox (khusus aplikasi test); tidak ditampilkan sebagai merchant biasa. */
  sandboxMerchants: Merchant[];
  merchants: Merchant[];
  apps: AppItem[];
  invoices: Invoice[];
}

export type ConsoleLoad =
  | { status: "ok"; data: ConsoleData }
  | { status: "no_org"; user: ConsoleUser }
  | { status: "error"; message: string };

/** Error dari gateway; `body` berisi seluruh respons (mis. challenge_id untuk coba lagi). */
export class ConsoleError extends Error {
  constructor(
    public status: number,
    message: string,
    public body: Record<string, unknown> = {},
  ) {
    super(message);
  }
}

async function request<T>(method: string, path: string, orgId?: string, payload?: unknown): Promise<T> {
  const { data } = (await supabase?.auth.getSession()) ?? { data: { session: null } };
  const token = data.session?.access_token;
  if (!token) throw new ConsoleError(401, "Sesi login berakhir. Masuk lagi.");
  const headers: Record<string, string> = { Authorization: `Bearer ${token}` };
  if (orgId) headers["X-Org-Id"] = orgId;
  if (payload !== undefined) headers["Content-Type"] = "application/json";
  let res: Response;
  try {
    res = await fetch(`${GATEWAY_URL}/api/v2/console/${path}`, {
      method,
      headers,
      cache: "no-store",
      body: payload === undefined ? undefined : JSON.stringify(payload),
    });
  } catch {
    throw new ConsoleError(0, "Tidak bisa terhubung ke gateway. Periksa koneksi internetmu.");
  }
  const body = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) throw new ConsoleError(res.status, body.error ?? `Gateway membalas HTTP ${res.status}`, body as Record<string, unknown>);
  return body;
}

const call = <T,>(path: string, orgId?: string) => request<T>("GET", path, orgId);

/* ------------------------------------------------------------------ kelola */

/** Saluran OTP Shopee: 1 = SMS, 3 = WhatsApp. */
export const OTP_CHANNEL = { SMS: 1, WhatsApp: 3 } as const;

export interface OtpRequested {
  challenge_id: string;
  phone: string;
  channel: number;
  expires_in: number;
}

export type OtpResult =
  | { status: "CONNECTED"; merchant: RawMerchant }
  /** OTP diterima dan merchant-nya pasti; login diselesaikan lewat otpComplete. */
  | { status: "VERIFIED"; verification_id: string; merchant_id: string; merchant_name: string }
  | { status: "MERCHANT_SELECTION_NEEDED"; verification_id: string; merchants: { id: string; name: string; active: boolean }[] };

export interface NewAppKeys {
  app: { id: string; name: string; merchant_id: string; client_key: string; mode: Mode };
  api_key: string;
  client_key: string;
}

/** Panggilan tulis untuk satu org. Semua melempar ConsoleError bila gagal. */
export function consoleActions(orgId: string) {
  return {
    otpRequest: (phone: string, password: string, channel: number) =>
      request<OtpRequested>("POST", "merchants/otp/request", orgId, { phone, password, channel }),
    otpVerify: (challengeId: string, otp: string, staticQris: string) =>
      request<OtpResult>("POST", "merchants/otp/verify", orgId, { challenge_id: challengeId, otp, static_qris: staticQris }),
    otpComplete: (verificationId: string, merchantId: string, staticQris: string) =>
      request<OtpResult>("POST", "merchants/otp/complete", orgId, { verification_id: verificationId, merchant_id: merchantId, static_qris: staticQris }),
    setStaticQris: (merchantId: string, staticQris: string) =>
      request<{ success: boolean }>("PUT", `merchants/${encodeURIComponent(merchantId)}/static-qris`, orgId, { static_qris: staticQris }),
    /** Logout merchant dari Shopee; merchant & aplikasinya tetap, bisa login ulang via OTP. */
    disconnectMerchant: (merchantId: string) =>
      request<{ success: boolean }>("POST", `merchants/${encodeURIComponent(merchantId)}/disconnect`, orgId),
    /** Hapus merchant dari organisasi (ditolak bila masih dipakai aplikasi). */
    releaseMerchant: (merchantId: string) => request<{ success: boolean }>("DELETE", `merchants/${encodeURIComponent(merchantId)}`, orgId),
    createApp: (name: string, merchantId: string, mode: Mode) =>
      request<NewAppKeys>("POST", "apps", orgId, { name, merchant_id: merchantId, mode }),
    /** Tagihan uji dari aplikasi mode test (QR palsu, tidak bisa dibayar sungguhan). */
    testInvoice: (appId: string, amount: number) =>
      request<TestInvoice>("POST", `apps/${encodeURIComponent(appId)}/test-invoice`, orgId, { amount }),
    /** Simulasikan tagihan test lunas / kedaluwarsa; webhook tetap terkirim. */
    simulate: (appId: string, invoiceId: string, status: "paid" | "expired") =>
      request<RawInvoice>("POST", `apps/${encodeURIComponent(appId)}/invoices/${encodeURIComponent(invoiceId)}/simulate`, orgId, { status }),
    renameApp: (appId: string, name: string) => request<{ name: string }>("PATCH", `apps/${encodeURIComponent(appId)}`, orgId, { name }),
    deleteApp: (appId: string) => request<{ success: boolean }>("DELETE", `apps/${encodeURIComponent(appId)}`, orgId),
    rollSecret: (appId: string) => request<{ api_key: string }>("POST", `apps/${encodeURIComponent(appId)}/secret-key`, orgId),
    rollClient: (appId: string) => request<{ client_key: string }>("POST", `apps/${encodeURIComponent(appId)}/client-key`, orgId),
    setWebhook: (appId: string, url: string) =>
      request<{ webhook_url: string; webhook_secret: string }>("PUT", `apps/${encodeURIComponent(appId)}/webhook`, orgId, { url }),
    testWebhook: (appId: string) =>
      request<{ success: boolean; status_code: number; error?: string }>("POST", `apps/${encodeURIComponent(appId)}/webhook/test`, orgId),
  };
}

export type ConsoleActions = ReturnType<typeof consoleActions>;

export interface TestInvoice {
  id: string;
  order_id: string;
  amount: number;
  status: Invoice["status"];
  expires_at: string;
  qris_image_base64?: string;
  redirect_url?: string;
}

export type MemberRole = ConsoleOrg["role"];

export interface Member {
  user_id: string;
  email: string;
  role: MemberRole;
  status: "active" | "invited";
  invited_by: string;
  invited_at: string;
  joined_at?: string;
}

/** Anggota tim satu org. Semua melempar ConsoleError bila gagal. */
export function teamActions(orgId: string) {
  const path = (userId: string) => `members/${encodeURIComponent(userId)}`;
  return {
    list: () => request<{ members: Member[]; invites_enabled: boolean }>("GET", "members", orgId),
    invite: (email: string, role: MemberRole) =>
      request<{ member: Member; email_sent: boolean }>("POST", "members", orgId, { email, role }),
    setRole: (userId: string, role: MemberRole) => request<{ member: Member }>("PATCH", path(userId), orgId, { role }),
    remove: (userId: string) => request<{ success: boolean }>("DELETE", path(userId), orgId),
    resend: (userId: string) => request<{ email_sent: boolean }>("POST", `${path(userId)}/resend`, orgId),
  };
}

export type TeamActions = ReturnType<typeof teamActions>;

export const errorText = (err: unknown) => (err instanceof Error ? err.message : "Terjadi kesalahan. Coba lagi.");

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
  sandbox?: boolean;
}

interface RawApp {
  id: string;
  name: string;
  merchant_id: string;
  client_key: string;
  webhook_url: string;
  created_at: string;
  mode?: Mode;
  last_used_at?: string | null;
}

export interface RawInvoice {
  id: string;
  app_id: string;
  merchant_id: string;
  order_id: string;
  amount: number;
  status: Invoice["status"];
  created_at: string;
  paid_at?: string;
  transaction_id?: string;
  mode?: Mode;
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
  provider: "shopeepay",
  status: m.status === "connected" ? "connected" : m.status === "logged_out" ? "logged_out" : "needs_login",
  qrisSet: m.static_qris_set,
  segment: "Live",
  connectedAt: m.updated_at,
  shopeeMerchantId: m.shopee_merchant_id,
});

const toApp = (a: RawApp): AppItem => ({
  id: a.id,
  name: a.name,
  merchantId: a.merchant_id,
  mode: a.mode ?? "live",
  keyPreview: "", // gateway hanya menyimpan hash secret key
  clientKey: a.client_key,
  createdAt: a.created_at,
  lastUsedAt: a.last_used_at ?? null,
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
  mode: v.mode ?? "live",
});

const ORG_KEY = "cravepay.org";

/** Buat organisasi baru (pembuat jadi owner). Tidak butuh organisasi aktif. */
export const createOrg = (name: string) =>
  request<{ org: ConsoleOrg }>("POST", "orgs", undefined, { name });

/** Organisasi yang terakhir dipilih di browser ini. */
export function rememberOrg(orgId: string) {
  try {
    window.localStorage.setItem(ORG_KEY, orgId);
  } catch {
    /* penyimpanan browser tidak tersedia: kembali ke organisasi pertama */
  }
}

function preferredOrg(): string | null {
  try {
    return window.localStorage.getItem(ORG_KEY);
  } catch {
    return null;
  }
}

/** Muat semua data dashboard untuk organisasi terpilih (bawaan: yang pertama). */
export async function loadConsole(): Promise<ConsoleLoad> {
  try {
    const me = await call<{ user: ConsoleUser; orgs: ConsoleOrg[] }>("me");
    const want = preferredOrg();
    const org = me.orgs.find((o) => o.id === want) ?? me.orgs[0];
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
        orgs: me.orgs,
        merchants: ms.merchants.filter((m) => !m.sandbox).map((m, i) => toMerchant(m, i, org.name)),
        sandboxMerchants: ms.merchants.filter((m) => m.sandbox).map((m, i) => toMerchant(m, i, org.name)),
        apps: as.apps.map(toApp),
        invoices: is.invoices.map(toInvoice),
      },
    };
  } catch (err) {
    return { status: "error", message: err instanceof Error ? err.message : "Gagal memuat data." };
  }
}

export type AccessStatus = "pending" | "approved" | "rejected";

export interface AccessRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  reason: string;
  status: AccessStatus;
  created_at: string;
  decided_at?: string;
  decided_by?: string;
}

/** Permintaan akses dari landing page (hanya platform admin; selain itu 403). */
export function accessActions(orgId: string) {
  const path = (id: string) => `access-requests/${encodeURIComponent(id)}`;
  return {
    list: (status: AccessStatus) =>
      request<{ requests: AccessRequest[]; invites_enabled: boolean }>("GET", `access-requests?status=${status}`, orgId),
    approve: (id: string, orgName: string) =>
      request<{ org: { id: string; name: string }; email_sent: boolean }>("POST", `${path(id)}/approve`, orgId, { org_name: orgName }),
    reject: (id: string) => request<{ success: boolean }>("POST", `${path(id)}/reject`, orgId),
  };
}

/** Tema popup / halaman bayar per merchant (disimpan di gateway). */
export function themeActions(orgId: string) {
  const path = (merchantId: string) => `merchants/${encodeURIComponent(merchantId)}/checkout-theme`;
  return {
    get: (merchantId: string) => request<{ theme: GatewayTheme | null }>("GET", path(merchantId), orgId),
    save: (merchantId: string, theme: GatewayTheme) => request<{ success: boolean }>("PUT", path(merchantId), orgId, theme),
  };
}

export interface WebhookEvent {
  id: string;
  type: string;
  invoice_id: string;
  status: "pending" | "delivered" | "failed";
  attempts: number;
  last_status: number;
  last_error: string;
  created_at: string;
  last_attempt_at?: string;
  next_attempt_at?: string;
  delivered_at?: string;
  payload: unknown;
}

/** Log webhook per aplikasi + kirim ulang manual. */
export function webhookActions(orgId: string) {
  const base = (appId: string) => `apps/${encodeURIComponent(appId)}/webhook/events`;
  return {
    list: (appId: string) => request<{ events: WebhookEvent[] }>("GET", base(appId), orgId),
    resend: (appId: string, eventId: string) =>
      request<WebhookEvent & { success: boolean }>("POST", `${base(appId)}/${encodeURIComponent(eventId)}/resend`, orgId),
  };
}
