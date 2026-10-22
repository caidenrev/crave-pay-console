import React, { useMemo, useState } from "react";
import {
  DAY_MS,
  NOW,
  countPaid,
  merchantBars,
  rupiahShort,
  statusShare,
  sumPaid,
  weeklyBars,
  type AppItem,
  type Invoice,
  type Merchant,
  type Mode,
} from "../../lib/data";
import {
  FILTER_STATUS,
  INVOICE_FILTERS,
  MERCHANT_FILTERS,
  TX_PAGE_SIZE,
  type InvoiceFilter,
  type KeyAction,
  type MerchantAction,
  type MerchantFilter,
  type NavTab,
} from "./constants";
import { consoleActions, loadConsole, type ConsoleData } from "../../lib/consoleApi";
import { useAccessRequests } from "./useAccessRequests";
import { useTeam } from "./useTeam";

/** Semua state, angka turunan, dan aksi dashboard, berangkat dari data asli gateway. */
export function useDashboard(initial: ConsoleData) {
  const { user, org } = initial;
  const [activeNav, setActiveNav] = useState<NavTab>("Ringkasan");

  // data
  const [merchants, setMerchants] = useState<Merchant[]>(initial.merchants);
  const [apps, setApps] = useState<AppItem[]>(initial.apps);
  const [invoices, setInvoices] = useState<Invoice[]>(initial.invoices);

  // Aksi kelola yang backend-nya belum ada membuka penanda "segera hadir",
  // supaya tidak ada tombol yang pura-pura berhasil di atas data asli.
  const [comingSoon, setComingSoon] = useState<string | null>(null);
  const soon = (feature: string) => setComingSoon(feature);
  const displayName = (user.email.split("@")[0] ?? "").replace(/^./, (c) => c.toUpperCase());

  // ringkasan
  const weeks = useMemo(() => weeklyBars(invoices), [invoices]);
  const [selectedWeekId, setSelectedWeekId] = useState<number>(5);
  const [invoiceFilter, setInvoiceFilter] = useState<InvoiceFilter>("Menunggu");
  const [assistantInput, setAssistantInput] = useState("");
  const [assistantReply, setAssistantReply] = useState<string | null>(null);

  // transaksi
  const [txSearch, setTxSearch] = useState("");
  const [txPage, setTxPage] = useState(0);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isTestInvoiceOpen, setIsTestInvoiceOpen] = useState(false);

  // merchant
  const mBars = useMemo(() => merchantBars(invoices, merchants), [invoices, merchants]);
  const [selectedMerchantBarId, setSelectedMerchantBarId] = useState<number>(1);
  const [merchantFilter, setMerchantFilter] = useState<MerchantFilter>("Semua");
  const [merchantSearch, setMerchantSearch] = useState("");
  const [merchantInput, setMerchantInput] = useState("");
  const [merchantReply, setMerchantReply] = useState<string | null>(null);
  const [selectedMerchant, setSelectedMerchant] = useState<Merchant | null>(null);
  const [isConnectOpen, setIsConnectOpen] = useState(false);

  // api key
  const [isCreateAppOpen, setIsCreateAppOpen] = useState(false);
  const [revealedKey, setRevealedKey] = useState<{ app: AppItem; key: string; rolled?: boolean } | null>(null);
  const [editingApp, setEditingApp] = useState<AppItem | null>(null);
  const [pendingKeyAction, setPendingKeyAction] = useState<{ kind: KeyAction; app: AppItem } | null>(null);
  const [webhookLogApp, setWebhookLogApp] = useState<AppItem | null>(null);

  // header
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isCreateOrgOpen, setIsCreateOrgOpen] = useState(false);

  // panduan dashboard: muncul sekali untuk tiap akun di browser ini
  const guideKey = `cravepay.guide.v1:${user.id}`;
  const [guideOpen, setGuideOpen] = useState(() => {
    try {
      return !window.localStorage.getItem(guideKey);
    } catch {
      return false;
    }
  });
  const [guideStep, setGuideStep] = useState(0);
  const guide = {
    open: guideOpen,
    step: guideStep,
    setStep: setGuideStep,
    start: () => {
      setGuideStep(0);
      setGuideOpen(true);
    },
    close: () => {
      setGuideOpen(false);
      try {
        window.localStorage.setItem(guideKey, new Date().toISOString());
      } catch {
        /* tanpa penyimpanan browser panduan bisa muncul lagi; tidak masalah */
      }
    },
  };

  const merchantLayout = activeNav === "Merchant";

  /* ------------------------------- angka turunan ------------------------------- */
  const week = 7 * DAY_MS;
  const volThisWeek = sumPaid(invoices, NOW - week);
  const volLastWeek = sumPaid(invoices, NOW - 2 * week, NOW - week);
  const txThisWeek = countPaid(invoices, NOW - week);
  const txLastWeek = countPaid(invoices, NOW - 2 * week, NOW - week);
  const share30 = statusShare(invoices, NOW - 30 * DAY_MS);
  const share7 = statusShare(invoices, NOW - 7 * DAY_MS);
  const liveMerchants = merchants.filter((m) => m.segment === "Live");
  const connectedLive = liveMerchants.filter((m) => m.status === "connected");
  const connectedCount = merchants.filter((m) => m.status === "connected").length;
  const newMerchantsThisMonth = merchants.filter((m) => NOW - Date.parse(m.connectedAt) < 30 * DAY_MS).length;
  const pendingInvoices = invoices.filter((i) => i.status === "pending");
  const pendingTotal = pendingInvoices.reduce((s, i) => s + i.amount, 0);
  const vol30 = sumPaid(invoices, NOW - 30 * DAY_MS);
  const volPrev30 = sumPaid(invoices, NOW - 60 * DAY_MS, NOW - 30 * DAY_MS);
  const paid30Count = countPaid(invoices, NOW - 30 * DAY_MS);
  const needsLogin = merchants.filter((m) => m.status === "needs_login");
  const [sandboxMerchants, setSandboxMerchants] = useState<Merchant[]>(initial.sandboxMerchants ?? []);
  const merchantName = (id: string) => (merchants.find((m) => m.id === id) ?? sandboxMerchants.find((m) => m.id === id))?.name ?? id;
  const appName = (id: string) => apps.find((a) => a.id === id)?.name ?? id;

  const invoiceCounts: Record<InvoiceFilter, number> = {
    Menunggu: invoices.filter((i) => i.status === "pending").length,
    Lunas: invoices.filter((i) => i.status === "paid").length,
    Kedaluwarsa: invoices.filter((i) => i.status === "expired").length,
    Semua: invoices.length,
  };
  const invoiceTabs = INVOICE_FILTERS.map((l) => ({ label: l, count: invoiceCounts[l] }));
  const recentInvoices = invoices.filter((i) => !FILTER_STATUS[invoiceFilter] || i.status === FILTER_STATUS[invoiceFilter]).slice(0, 5);
  const filteredInvoices = invoices.filter((i) => {
    const st = FILTER_STATUS[invoiceFilter];
    const q = txSearch.trim().toLowerCase();
    return (
      (!st || i.status === st) &&
      (!q ||
        i.orderId.toLowerCase().includes(q) ||
        i.id.toLowerCase().includes(q) ||
        String(i.amount).includes(q.replace(/\D/g, "") || "¤") ||
        appName(i.appId).toLowerCase().includes(q))
    );
  });
  const pageCount = Math.max(1, Math.ceil(filteredInvoices.length / TX_PAGE_SIZE));
  const page = Math.min(txPage, pageCount - 1);
  const pageInvoices = filteredInvoices.slice(page * TX_PAGE_SIZE, page * TX_PAGE_SIZE + TX_PAGE_SIZE);

  const merchantMatches: Record<MerchantFilter, (m: Merchant) => boolean> = {
    Semua: () => true,
    Terhubung: (m) => m.status === "connected",
    "Perlu Login": (m) => m.status === "needs_login",
    Terputus: (m) => m.status === "logged_out",
    "Tanpa QRIS": (m) => !m.qrisSet,
  };
  const merchantTabs = MERCHANT_FILTERS.map((l) => ({ label: l, count: merchants.filter(merchantMatches[l]).length }));
  /** Merchant yang benar-benar bisa menerima tagihan: sesi Shopee aktif dan QRIS statis sudah diatur. */
  const readyMerchants = merchants.filter((m) => m.status === "connected" && m.qrisSet);
  const appsOf = (merchantId: string) => apps.filter((a) => a.merchantId === merchantId);
  const filteredMerchants = merchants.filter((m) => {
    const seg = merchantMatches[merchantFilter](m);
    const q = merchantSearch.trim().toLowerCase();
    return seg && (!q || m.name.toLowerCase().includes(q) || m.handle.toLowerCase().includes(q) || m.storeId.includes(q));
  });
  const merchantStatusShare = (() => {
    const total = Math.max(merchants.length, 1);
    return [
      { label: "Terhubung", value: connectedCount / total },
      { label: "Terputus", value: merchants.filter((m) => m.status === "logged_out").length / total },
      { label: "Perlu Login", value: needsLogin.length / total },
    ];
  })();

  /** Volume lunas 30 hari (hanya mode live; tagihan test tidak dihitung). */
  const merchantVolume = (id: string) =>
    invoices
      .filter((i) => i.merchantId === id && i.mode === "live" && i.status === "paid" && Date.parse(i.createdAt) >= NOW - 30 * DAY_MS)
      .reduce((s, i) => s + i.amount, 0);

  const appShare = useMemo(() => {
    const live = apps.filter((a) => a.mode === "live");
    const rows = live.map((a) => ({
      app: a,
      amount: invoices.filter((i) => i.appId === a.id && i.status === "paid" && Date.parse(i.createdAt) >= NOW - 30 * DAY_MS).reduce((s, i) => s + i.amount, 0),
    }));
    const total = rows.reduce((s, r) => s + r.amount, 0) || 1;
    return rows.sort((a, b) => b.amount - a.amount).map((r) => ({ ...r, share: r.amount / total }));
  }, [apps, invoices]);

  const notifications = [
    ...needsLogin.map((m) => ({ id: `nl-${m.id}`, text: `${m.name} terputus dari Shopee, perlu login ulang`, tone: "bad" as const })),
    ...(pendingInvoices.length ? [{ id: "pending", text: `${pendingInvoices.length} tagihan sedang menunggu pembayaran`, tone: "warn" as const }] : []),
    ...apps.filter((a) => a.mode === "live" && !a.webhookUrl).map((a) => ({ id: `wh-${a.id}`, text: `${a.name} belum punya URL webhook`, tone: "warn" as const })),
  ];

  /* --------------------------------- aksi --------------------------------- */
  const flash = (setter: (v: string | null) => void, text: string) => {
    setter(text);
    window.setTimeout(() => setter(null), 4000);
  };

  const goTransactions = (filter: InvoiceFilter, search = "") => {
    setInvoiceFilter(filter);
    setTxSearch(search);
    setTxPage(0);
    setActiveNav("Transaksi");
  };

  const changeTxSearch = (v: string) => {
    setTxSearch(v);
    setTxPage(0);
  };

  const changeTxFilter = (v: InvoiceFilter) => {
    setInvoiceFilter(v);
    setTxPage(0);
  };

  const handleAssistantSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = assistantInput.trim();
    if (!q) return;
    flash(setAssistantReply, `Menampilkan transaksi untuk "${q}"`);
    setAssistantInput("");
    goTransactions("Semua", q);
  };

  const handleMerchantSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = merchantInput.trim();
    if (!q) return;
    setMerchantSearch(q);
    setMerchantFilter("Semua");
    flash(setMerchantReply, `Mencari merchant "${q}"`);
    setMerchantInput("");
  };

  const checkAllConnections = () => {
    flash(setMerchantReply, `${connectedCount} merchant terhubung, ${needsLogin.length} perlu login ulang`);
    if (needsLogin.length) setMerchantFilter("Perlu Login");
  };

  const showTopMerchant = () => {
    const top = [...mBars].sort((a, b) => b.amount - a.amount)[0];
    if (!top) return;
    setSelectedMerchantBarId(top.id);
    flash(setMerchantReply, `Teratas 30 hari: ${merchantName(top.merchantId)} (${rupiahShort(top.amount)})`);
  };

  /* ------------------------- kelola lewat gateway (console API) ------------------------- */
  const api = useMemo(() => consoleActions(org.id), [org.id]);
  const canManageMerchants = org.role === "owner" || org.role === "admin";
  const canManageApps = canManageMerchants || org.role === "developer";
  const [staticQrisFor, setStaticQrisFor] = useState<Merchant | null>(null);
  const [webhookSecret, setWebhookSecret] = useState<{ app: string; secret: string } | null>(null);

  /** Muat ulang data dari gateway setelah ada perubahan (tab & filter tetap). */
  const refresh = async () => {
    const r = await loadConsole();
    if (r.status !== "ok") return;
    setMerchants(r.data.merchants);
    setSandboxMerchants(r.data.sandboxMerchants);
    setApps(r.data.apps);
    setInvoices(r.data.invoices);
  };

  const deny = (what: string) => soon(`${what} — perlu peran ${what.startsWith("Hubungkan") ? "Owner atau Admin" : "Owner, Admin, atau Developer"}`);

  const merchantConnected = async (name: string) => {
    setIsConnectOpen(false);
    await refresh();
    setActiveNav("Merchant");
    flash(setMerchantReply, `${name} terhubung ke gateway`);
  };

  const createApp = async (name: string, merchantId: string, mode: Mode) => {
    const res = await api.createApp(name, merchantId, mode);
    const app: AppItem = {
      id: res.app.id,
      name: res.app.name,
      merchantId: res.app.merchant_id,
      mode: res.app.mode ?? mode,
      keyPreview: "",
      clientKey: res.client_key,
      createdAt: new Date().toISOString(),
      lastUsedAt: null,
      webhookUrl: null,
    };
    setIsCreateAppOpen(false);
    setRevealedKey({ app, key: res.api_key });
    setActiveNav("API Key");
    await refresh();
  };

  /** Simpan perubahan nama & URL webhook; secret webhook baru ditampilkan sekali. */
  const updateApp = async (app: AppItem, patch: { name: string; webhookUrl: string | null }) => {
    if (patch.name !== app.name) await api.renameApp(app.id, patch.name);
    if ((patch.webhookUrl ?? "") !== (app.webhookUrl ?? "")) {
      const res = await api.setWebhook(app.id, patch.webhookUrl ?? "");
      if (res.webhook_url) setWebhookSecret({ app: patch.name, secret: res.webhook_secret });
    }
    setEditingApp(null);
    await refresh();
  };

  /** Jalankan aksi key yang sudah dikonfirmasi: ganti secret, ganti client, atau hapus aplikasi. */
  const confirmKeyAction = async () => {
    if (!pendingKeyAction) return;
    const { kind, app } = pendingKeyAction;
    if (kind === "rollSecret") {
      const res = await api.rollSecret(app.id);
      setRevealedKey({ app, key: res.api_key, rolled: true });
    } else if (kind === "rollClient") {
      await api.rollClient(app.id);
    } else {
      await api.deleteApp(app.id);
    }
    setPendingKeyAction(null);
    await refresh();
  };

  const [pendingMerchantAction, setPendingMerchantAction] = useState<{ kind: MerchantAction; merchant: Merchant } | null>(null);

  /** Jalankan aksi merchant yang sudah dikonfirmasi: logout dari Shopee atau hapus dari organisasi. */
  const confirmMerchantAction = async () => {
    if (!pendingMerchantAction) return;
    const { kind, merchant } = pendingMerchantAction;
    if (kind === "disconnect") await api.disconnectMerchant(merchant.id);
    else await api.releaseMerchant(merchant.id);
    setPendingMerchantAction(null);
    setSelectedMerchant(null);
    await refresh();
    flash(setMerchantReply, kind === "disconnect" ? `${merchant.name} sudah logout dari Shopee` : `${merchant.name} dihapus dari organisasi`);
  };
  const merchantAction = (kind: MerchantAction, merchant: Merchant) =>
    canManageMerchants ? setPendingMerchantAction({ kind, merchant }) : deny("Hubungkan / kelola merchant");
  const openStaticQris = (merchant: Merchant) => (canManageMerchants ? setStaticQrisFor(merchant) : deny("Hubungkan / kelola merchant"));

  const saveStaticQris = async (merchant: Merchant, qris: string) => {
    await api.setStaticQris(merchant.id, qris);
    setStaticQrisFor(null);
    setSelectedMerchant(null);
    await refresh();
  };

  const openConnect = () => (canManageMerchants ? setIsConnectOpen(true) : deny("Hubungkan merchant"));
  /** Mode awal form buat API key (tombol "buat aplikasi test" membuka dengan mode test). */
  const [createAppMode, setCreateAppMode] = useState<Mode>("live");
  const openCreateApp = (mode: Mode = "live") => {
    if (!canManageApps) return deny("Buat API key");
    // tanpa merchant pun bisa mulai dengan aplikasi test (merchant sandbox)
    setCreateAppMode(merchants.length ? mode : "test");
    setIsCreateAppOpen(true);
  };
  const appAction = (fn: () => void, what: string) => (canManageApps ? fn() : deny(what));

  /* ------------------------------- mode test ------------------------------- */
  const testApps = apps.filter((a) => a.mode === "test");
  const openTestInvoice = () => (canManageApps ? setIsTestInvoiceOpen(true) : deny("Buat tagihan uji"));
  const createTestInvoice = async (appId: string, amount: number) => {
    const res = await api.testInvoice(appId, amount);
    await refresh();
    return res;
  };
  /** Simulasi dari modal tagihan uji: mengembalikan status baru lalu memuat ulang data. */
  const simulateById = async (appId: string, invoiceId: string, status: "paid" | "expired") => {
    const res = await api.simulate(appId, invoiceId, status);
    await refresh();
    return res.status;
  };
  /** Simulasikan tagihan test lunas / kedaluwarsa (webhook ikut terkirim). */
  const simulateInvoice = async (inv: Invoice, status: "paid" | "expired") => {
    const res = await api.simulate(inv.appId, inv.id, status);
    const updated: Invoice = { ...inv, status: res.status, paidAt: res.paid_at ?? null, transactionId: res.transaction_id ?? null };
    setInvoices((list) => list.map((i) => (i.id === inv.id ? updated : i)));
    setSelectedInvoice((cur) => (cur?.id === inv.id ? updated : cur));
    return updated;
  };
  const team = useTeam(org, user);
  const access = useAccessRequests(org);
  const openInvite = () => {
    if (!team.canInvite) return soon("Undang anggota — perlu peran Owner atau Admin");
    if (!team.invitesEnabled) return soon("Undang anggota — aktifkan dulu SUPABASE_SERVICE_ROLE_KEY di gateway");
    team.setIsInviteOpen(true);
  };
  const togglePlusAction = () => {
    if (activeNav === "Merchant") openConnect();
    else if (activeNav === "API Key") openCreateApp();
    else if (activeNav === "Tim") openInvite();
    else openTestInvoice();
  };
  const plusTitle =
    activeNav === "Merchant" ? "Hubungkan merchant" : activeNav === "API Key" ? "Buat API key" : activeNav === "Tim" ? "Undang anggota" : "Buat tagihan uji";

  return {
    // navigasi & data
    activeNav,
    setActiveNav,
    merchantLayout,
    merchants,
    apps,
    invoices,
    // ringkasan
    weeks,
    selectedWeekId,
    setSelectedWeekId,
    invoiceFilter,
    setInvoiceFilter,
    assistantInput,
    setAssistantInput,
    assistantReply,
    // transaksi
    txSearch,
    selectedInvoice,
    setSelectedInvoice,
    isTestInvoiceOpen,
    setIsTestInvoiceOpen,
    page,
    pageCount,
    setTxPage,
    // merchant
    mBars,
    selectedMerchantBarId,
    setSelectedMerchantBarId,
    merchantFilter,
    setMerchantFilter,
    merchantSearch,
    setMerchantSearch,
    merchantInput,
    setMerchantInput,
    merchantReply,
    selectedMerchant,
    setSelectedMerchant,
    isConnectOpen,
    setIsConnectOpen,
    // api key
    isCreateAppOpen,
    setIsCreateAppOpen,
    revealedKey,
    setRevealedKey,
    editingApp,
    setEditingApp,
    pendingKeyAction,
    setPendingKeyAction,
    webhookLogApp,
    setWebhookLogApp,
    updateApp,
    confirmKeyAction,
    // header
    isNotifOpen,
    setIsNotifOpen,
    isSettingsOpen,
    setIsSettingsOpen,
    isProfileOpen,
    setIsProfileOpen,
    // angka turunan
    volThisWeek,
    volLastWeek,
    txThisWeek,
    txLastWeek,
    share30,
    share7,
    liveMerchants,
    connectedLive,
    connectedCount,
    newMerchantsThisMonth,
    pendingInvoices,
    pendingTotal,
    vol30,
    volPrev30,
    paid30Count,
    needsLogin,
    merchantName,
    appName,
    invoiceTabs,
    recentInvoices,
    filteredInvoices,
    pageInvoices,
    merchantTabs,
    filteredMerchants,
    merchantStatusShare,
    merchantVolume,
    appShare,
    notifications,
    // aksi
    goTransactions,
    changeTxSearch,
    changeTxFilter,
    handleAssistantSubmit,
    handleMerchantSubmit,
    checkAllConnections,
    showTopMerchant,
    simulateInvoice,
    simulateById,
    createTestInvoice,
    testApps,
    createAppMode,
    merchantConnected,
    createApp,
    togglePlusAction,
    openConnect,
    openCreateApp,
    openTestInvoice,
    appAction,
    canManageApps,
    canManageMerchants,
    api,
    refresh,
    staticQrisFor,
    setStaticQrisFor,
    saveStaticQris,
    openStaticQris,
    pendingMerchantAction,
    setPendingMerchantAction,
    confirmMerchantAction,
    merchantAction,
    readyMerchants,
    appsOf,
    webhookSecret,
    setWebhookSecret,
    comingSoon,
    setComingSoon,
    soon,
    isCreateOrgOpen,
    setIsCreateOrgOpen,
    guide,
    // tim
    team,
    access,
    openInvite,
    // akun & organisasi
    orgs: initial.orgs,
    user,
    org,
    displayName,
    plusTitle,
  };
}

export type DashboardState = ReturnType<typeof useDashboard>;
