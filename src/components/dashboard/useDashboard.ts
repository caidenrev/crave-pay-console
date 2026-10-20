import React, { useMemo, useState } from "react";
import {
  DAY_MS,
  NOW,
  countPaid,
  merchantBars,
  newDemoClientKey,
  newDemoKey,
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
  type MerchantFilter,
  type NavTab,
} from "./constants";
import type { ConsoleData } from "../../lib/consoleApi";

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

  // header
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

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
  const merchantName = (id: string) => merchants.find((m) => m.id === id)?.name ?? id;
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

  const merchantCounts: Record<MerchantFilter, number> = {
    Semua: merchants.length,
    Live: merchants.filter((m) => m.segment === "Live").length,
    Test: merchants.filter((m) => m.segment === "Test").length,
    "Perlu Login": needsLogin.length,
  };
  const merchantTabs = MERCHANT_FILTERS.map((l) => ({ label: l, count: merchantCounts[l] }));
  const filteredMerchants = merchants.filter((m) => {
    const seg = merchantFilter === "Semua" || (merchantFilter === "Perlu Login" ? m.status === "needs_login" : m.segment === merchantFilter);
    const q = merchantSearch.trim().toLowerCase();
    return seg && (!q || m.name.toLowerCase().includes(q) || m.handle.toLowerCase().includes(q) || m.storeId.includes(q));
  });
  const merchantStatusShare = (() => {
    const total = Math.max(merchants.length, 1);
    return [
      { label: "Terhubung", value: connectedCount / total },
      { label: "Menunggu OTP", value: merchants.filter((m) => m.status === "pending_otp").length / total },
      { label: "Perlu Login", value: needsLogin.length / total },
    ];
  })();

  const merchantVolume = (id: string) =>
    invoices.filter((i) => i.merchantId === id && i.status === "paid" && Date.parse(i.createdAt) >= NOW - 30 * DAY_MS).reduce((s, i) => s + i.amount, 0);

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

  const simulatePay = (inv: Invoice) => {
    const paidAt = new Date().toISOString();
    const updated: Invoice = { ...inv, status: "paid", paidAt, transactionId: `TXTEST${Date.now().toString().slice(-8)}` };
    setInvoices((list) => list.map((i) => (i.id === inv.id ? updated : i)));
    setSelectedInvoice(updated);
  };

  const connectMerchant = (m: Merchant) => {
    setMerchants((list) => {
      const exists = list.find((x) => x.phone === m.phone);
      return exists ? list.map((x) => (x.phone === m.phone ? { ...x, status: "connected" } : x)) : [m, ...list];
    });
    setIsConnectOpen(false);
    setActiveNav("Merchant");
    flash(setMerchantReply, `${m.name} terhubung ke gateway`);
  };

  const createTestInvoice = (appId: string, amount: number) => {
    const app = apps.find((a) => a.id === appId)!;
    const inv: Invoice = {
      id: `inv_test_${Date.now().toString(36)}`,
      orderId: `TEST-${Date.now().toString().slice(-6)}`,
      appId,
      merchantId: app.merchantId,
      amount,
      status: "pending",
      createdAt: new Date().toISOString(),
      paidAt: null,
      transactionId: null,
      mode: "test",
    };
    setInvoices((list) => [inv, ...list]);
    setIsTestInvoiceOpen(false);
    setSelectedInvoice(inv);
  };

  const createApp = (name: string, merchantId: string, mode: Mode) => {
    const key = newDemoKey(mode);
    const app: AppItem = {
      id: `app_${Date.now().toString(36)}`,
      name,
      merchantId,
      mode,
      keyPreview: `${key.slice(0, 13)}…${key.slice(-4)}`,
      clientKey: newDemoClientKey(mode),
      createdAt: new Date().toISOString(),
      lastUsedAt: null,
      webhookUrl: null,
    };
    setApps((list) => [app, ...list]);
    setIsCreateAppOpen(false);
    setRevealedKey({ app, key });
    setActiveNav("API Key");
  };

  const updateApp = (id: string, patch: Partial<Pick<AppItem, "name" | "webhookUrl">>) => {
    setApps((list) => list.map((a) => (a.id === id ? { ...a, ...patch } : a)));
    setEditingApp(null);
  };

  /** Jalankan aksi key yang sudah dikonfirmasi: ganti secret, ganti client, atau hapus aplikasi. */
  const confirmKeyAction = () => {
    if (!pendingKeyAction) return;
    const { kind, app } = pendingKeyAction;
    if (kind === "rollSecret") {
      const key = newDemoKey(app.mode);
      const updated = { ...app, keyPreview: `${key.slice(0, 13)}…${key.slice(-4)}` };
      setApps((list) => list.map((a) => (a.id === app.id ? updated : a)));
      setRevealedKey({ app: updated, key, rolled: true });
    } else if (kind === "rollClient") {
      const clientKey = newDemoClientKey(app.mode);
      setApps((list) => list.map((a) => (a.id === app.id ? { ...a, clientKey } : a)));
    } else {
      setApps((list) => list.filter((a) => a.id !== app.id));
    }
    setPendingKeyAction(null);
  };

  const openConnect = () => soon("Hubungkan merchant lewat OTP");
  const openCreateApp = () => soon("Buat API key dari console");
  const openTestInvoice = () => soon("Buat tagihan uji");
  const togglePlusAction = () => {
    if (activeNav === "Merchant") openConnect();
    else if (activeNav === "API Key") openCreateApp();
    else openTestInvoice();
  };
  const plusTitle = activeNav === "Merchant" ? "Hubungkan merchant" : activeNav === "API Key" ? "Buat API key" : "Buat tagihan uji";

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
    simulatePay,
    connectMerchant,
    createTestInvoice,
    createApp,
    togglePlusAction,
    openConnect,
    openCreateApp,
    openTestInvoice,
    comingSoon,
    setComingSoon,
    soon,
    // akun & organisasi
    user,
    org,
    displayName,
    plusTitle,
  };
}

export type DashboardState = ReturnType<typeof useDashboard>;
