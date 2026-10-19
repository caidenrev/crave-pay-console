import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  Settings,
  ChevronDown,
  ChevronRight,
  Mail,
  PlusCircle,
  Wallet,
  Briefcase,
  Contact,
  Info,
  Calendar,
  FileText,
  Hourglass,
  CalendarCheck,
  Award,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Search,
  Building2,
  FileCheck2,
  Receipt,
  X,
  Phone,
  Globe,
  TrendingUp,
  Copy,
  KeyRound,
  QrCode,
} from "lucide-react";
import {
  BrandLogoIcon,
  ClientOnboardingIllustration,
  ClientRetentionDonutChart,
  OwnerAvatar,
  ProgressDonutChart,
  PromoIllustration,
  StarIcon,
  TeamAvatar1,
  TeamAvatar2,
  TeamAvatar3,
  TeamAvatar4,
  renderAvatar,
} from "../components/art";
import {
  DAY_MS,
  NOW,
  countPaid,
  dateTime,
  initialApps,
  initialInvoices,
  initialMerchants,
  merchantBars,
  newDemoKey,
  organization,
  pct,
  rupiah,
  rupiahShort,
  statusShare,
  sumPaid,
  team,
  timeAgo,
  weeklyBars,
  type AppItem,
  type Invoice,
  type InvoiceStatus,
  type Merchant,
  type Mode,
} from "../lib/data";

type NavTab = "Ringkasan" | "Merchant" | "Transaksi" | "API Key" | "Analitik";
type InvoiceFilter = "Menunggu" | "Lunas" | "Kedaluwarsa" | "Semua";
type MerchantFilter = "Semua" | "Live" | "Test" | "Perlu Login";

const FILTER_STATUS: Record<InvoiceFilter, InvoiceStatus | null> = {
  Menunggu: "pending",
  Lunas: "paid",
  Kedaluwarsa: "expired",
  Semua: null,
};
const MERCHANT_STATUS_LABEL: Record<Merchant["status"], string> = {
  connected: "Terhubung",
  needs_login: "Perlu Login",
  pending_otp: "Menunggu OTP",
};

const firstName = organization.owner.name.split(" ")[0];

function StatusPill({ status }: { status: InvoiceStatus }) {
  if (status === "paid")
    return (
      <span className="inline-block bg-[#DCFCE7] text-[#16A34A] text-[11px] font-bold px-3 py-1 rounded-full whitespace-nowrap">Lunas</span>
    );
  if (status === "pending")
    return (
      <span className="inline-block bg-[#FEF3C7] text-[#D97706] text-[11px] font-bold px-3 py-1 rounded-full whitespace-nowrap">Menunggu</span>
    );
  return (
    <span className="inline-block bg-[#F1F5F9] text-[#64748B] text-[11px] font-bold px-3 py-1 rounded-full whitespace-nowrap">Kedaluwarsa</span>
  );
}

function ModeTag({ mode }: { mode: Mode }) {
  return mode === "live" ? (
    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-[#DCE2FF] text-[#2D3FE7]">LIVE</span>
  ) : (
    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-[#F1F5F9] text-[#64748B]">TEST</span>
  );
}

function Delta({ current, previous, suffix = "" }: { current: number; previous: number; suffix?: string }) {
  if (previous === 0) return <span className="text-[#64748B] font-bold">baru</span>;
  const d = (current - previous) / previous;
  const up = d >= 0;
  return (
    <span className={`${up ? "text-[#22C55E]" : "text-[#EF4444]"} font-bold flex items-center gap-1`}>
      {up ? "+" : "-"} {Math.abs(Math.round(d * 100))}%{suffix} <span className="text-[10px]">{up ? "▲" : "▼"}</span>
    </span>
  );
}

/** Kartu bar "pil" bergaris dari desain (Revenue Analytics). */
function PillBars({
  bars,
  selectedId,
  onSelect,
}: {
  bars: { id: number; week: string; month: string; amount: number; heightPercent: number }[];
  selectedId: number;
  onSelect: (id: number) => void;
}) {
  return (
    <div className="grid gap-2 sm:gap-5 pt-7 pb-1 px-1 sm:px-3" style={{ gridTemplateColumns: `repeat(${bars.length}, minmax(0, 1fr))` }}>
      {bars.map((item) => {
        const isSelected = selectedId === item.id;
        return (
          <button
            type="button"
            key={item.id}
            onClick={() => onSelect(item.id)}
            className="flex flex-col items-center cursor-pointer group relative"
            aria-pressed={isSelected}
            aria-label={`${item.week}: ${rupiah(item.amount)}`}
          >
            {isSelected && (
              <div className="absolute -top-8 z-20 flex flex-col items-center animate-fade-in">
                <div className="bg-[#16325B] text-white text-[12px] font-bold px-3.5 py-2 rounded-[10px] whitespace-nowrap shadow-md">
                  {rupiah(item.amount)}
                </div>
                <div className="w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-t-[8px] border-t-[#16325B] -mt-[1px]" />
              </div>
            )}
            <div className="w-[54px] sm:w-[66px] h-[200px] rounded-full striped-pill-track flex items-end overflow-hidden relative">
              <div
                style={{ height: `${item.heightPercent}%` }}
                className={`w-full rounded-full transition-all duration-300 ${
                  isSelected ? "bg-[#2D3FE7] shadow-[0_6px_18px_rgba(45,63,231,0.28)]" : "bg-[#16325B] group-hover:bg-[#1E4278]"
                }`}
              />
            </div>
            <div className="text-center mt-3.5">
              <div className="text-[12.5px] font-semibold text-[#1E293B]">{item.week}</div>
              <div className="text-[12px] font-medium text-[#64748B] mt-0.5">{item.month}</div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

function FilterTabs<T extends string>({
  tabs,
  value,
  onChange,
}: {
  tabs: { label: T; count: number }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="bg-[#F3F6FA] rounded-full p-1 flex items-center flex-wrap gap-1" role="tablist">
      {tabs.map((tab) => {
        const isActive = value === tab.label;
        return (
          <button
            key={tab.label}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.label)}
            className={`px-3 py-1.5 rounded-full text-[12px] flex items-center gap-1.5 transition-all cursor-pointer ${
              isActive ? "bg-[#2D3FE7] text-white font-semibold shadow-sm" : "text-[#334155] hover:text-[#0F172A] font-medium"
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`text-[10px] px-1.5 py-0.5 rounded-full leading-none font-bold ${
                isActive ? "bg-white text-[#0F172A]" : "bg-[#E2E8F0] text-[#64748B]"
              }`}
            >
              {String(tab.count).padStart(2, "0")}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function Modal({ title, onClose, children, wide }: { title: React.ReactNode; onClose: () => void; children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="fixed inset-0 z-50 bg-[#0F172A]/40 backdrop-blur-[2px] flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className={`bg-white rounded-[24px] ${wide ? "max-w-[560px]" : "max-w-[460px]"} w-full p-6 card-shadow border border-[#E2E8F0] animate-fade-in max-h-[92vh] overflow-y-auto`}>
        <div className="flex items-start justify-between mb-4 gap-3">
          <div className="min-w-0">{title}</div>
          <button
            onClick={onClose}
            aria-label="Tutup"
            className="w-8 h-8 rounded-full bg-[#F3F6FA] hover:bg-[#E2E8F0] flex items-center justify-center text-[#475569] cursor-pointer flex-shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

const inputClass =
  "w-full rounded-[12px] bg-[#F3F6FA] px-3.5 py-2.5 text-[13px] font-medium text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2D3FE7]";
const labelClass = "block text-[12px] font-bold text-[#334155] mb-1";
const primaryBtn =
  "px-4 py-2 rounded-[12px] bg-[#2D3FE7] text-white text-[12.5px] font-bold hover:bg-[#1E2FD6] transition-colors cursor-pointer shadow-sm disabled:opacity-50 disabled:cursor-not-allowed";
const softBtn = "px-4 py-2 rounded-[12px] bg-[#F3F6FA] text-[#475569] text-[12.5px] font-bold hover:bg-[#E2E8F0] transition-colors cursor-pointer";

export default function Dashboard() {
  const [activeNav, setActiveNav] = useState<NavTab>("Ringkasan");

  // data (contoh; diganti API konsol nanti)
  const [merchants, setMerchants] = useState<Merchant[]>(initialMerchants);
  const [apps, setApps] = useState<AppItem[]>(initialApps);
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);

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
  const [revealedKey, setRevealedKey] = useState<{ app: AppItem; key: string } | null>(null);

  // header
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const navItems: NavTab[] = ["Ringkasan", "Merchant", "Transaksi", "API Key", "Analitik"];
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
  const newMerchantsThisMonth = merchants.filter((m) => NOW - Date.parse(m.connectedAt) < 30 * DAY_MS).length;
  const pendingInvoices = invoices.filter((i) => i.status === "pending");
  const vol30 = sumPaid(invoices, NOW - 30 * DAY_MS);
  const volPrev30 = sumPaid(invoices, NOW - 60 * DAY_MS, NOW - 30 * DAY_MS);
  const needsLogin = merchants.filter((m) => m.status === "needs_login");
  const merchantName = (id: string) => merchants.find((m) => m.id === id)?.name ?? id;
  const appName = (id: string) => apps.find((a) => a.id === id)?.name ?? id;

  const invoiceCounts = {
    Menunggu: invoices.filter((i) => i.status === "pending").length,
    Lunas: invoices.filter((i) => i.status === "paid").length,
    Kedaluwarsa: invoices.filter((i) => i.status === "expired").length,
    Semua: invoices.length,
  };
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
  const PAGE = 10;
  const pageCount = Math.max(1, Math.ceil(filteredInvoices.length / PAGE));
  const page = Math.min(txPage, pageCount - 1);

  const merchantCounts = {
    Semua: merchants.length,
    Live: merchants.filter((m) => m.segment === "Live").length,
    Test: merchants.filter((m) => m.segment === "Test").length,
    "Perlu Login": needsLogin.length,
  };
  const filteredMerchants = merchants.filter((m) => {
    const seg =
      merchantFilter === "Semua" ||
      (merchantFilter === "Perlu Login" ? m.status === "needs_login" : m.segment === merchantFilter);
    const q = merchantSearch.trim().toLowerCase();
    return seg && (!q || m.name.toLowerCase().includes(q) || m.handle.toLowerCase().includes(q) || m.storeId.includes(q));
  });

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
    ...(pendingInvoices.length
      ? [{ id: "pending", text: `${pendingInvoices.length} tagihan sedang menunggu pembayaran`, tone: "warn" as const }]
      : []),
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
    const ok = merchants.filter((m) => m.status === "connected").length;
    flash(setMerchantReply, `${ok} merchant terhubung, ${needsLogin.length} perlu login ulang`);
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

  const togglePlusAction = () => {
    if (activeNav === "Merchant") setIsConnectOpen(true);
    else if (activeNav === "API Key") setIsCreateAppOpen(true);
    else setIsTestInvoiceOpen(true);
  };
  const plusTitle = activeNav === "Merchant" ? "Hubungkan merchant" : activeNav === "API Key" ? "Buat API key" : "Buat tagihan uji";

  /* ================================== RENDER ================================== */
  return (
    <div
      className="min-h-screen bg-[#F3F6FA] text-[#0F172A] antialiased selection:bg-[#2D3FE7] selection:text-white py-5 px-4 sm:px-6 lg:px-8 flex flex-col items-center"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <div className="w-full max-w-[1340px] mx-auto">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-[14px] bg-[#FEF3C7] px-4 py-2 text-[12px] font-medium text-[#92400E]">
          <span>
            <b>Mode demo:</b> semua angka, merchant, dan transaksi di halaman ini adalah data contoh. Belum terhubung ke gateway.
          </span>
          <Link to="/" className="font-bold underline underline-offset-2">
            Kembali ke beranda
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr_330px] gap-5 items-start">
          {/* ============================ KOLOM KIRI ============================ */}
          <div className="flex flex-col gap-5 relative">
            {/* 1. TOP BAR BERBENTUK L + AVATAR TIM */}
            <div className="relative z-20">
              <div className="bg-white rounded-t-[24px] rounded-r-[24px] lg:w-[638px] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 card-shadow relative">
                <Link to="/" className="flex items-center gap-2.5 pr-2">
                  <BrandLogoIcon />
                  <span className="text-[18px] font-extrabold tracking-tight text-[#0F172A]">Crave Pay</span>
                </Link>

                <nav className="flex items-center gap-1 sm:gap-2 flex-wrap" aria-label="Menu utama">
                  {navItems.map((item) => {
                    const isActive = activeNav === item;
                    return (
                      <button
                        key={item}
                        onClick={() => setActiveNav(item)}
                        aria-current={isActive ? "page" : undefined}
                        className={`px-3.5 py-2 rounded-[11px] text-[13px] transition-all duration-150 cursor-pointer ${
                          isActive
                            ? "bg-[#2D3FE7] text-white font-semibold shadow-[0_4px_12px_rgba(45,63,231,0.3)]"
                            : "text-[#334155] hover:text-[#0F172A] hover:bg-[#F3F6FA] font-medium"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="bg-white rounded-b-[24px] rounded-tr-[24px] lg:rounded-tr-none w-full pt-3 pb-4 px-5 flex items-center justify-between card-shadow relative">
                <svg className="hidden lg:block absolute -top-[1px] -right-[24px] w-[25px] h-[25px] pointer-events-none text-white" viewBox="0 0 25 25" fill="none" aria-hidden="true">
                  <path d="M0 0 H25 C11 0 0 11 0 25 V0 Z" fill="currentColor" />
                </svg>

                <button className="flex items-center cursor-pointer" title="Anggota tim" onClick={() => setIsSettingsOpen(true)}>
                  <TeamAvatar1 />
                  <TeamAvatar2 />
                  <TeamAvatar3 />
                  <TeamAvatar4 />
                  <div className="w-8 h-8 rounded-full bg-[#22C55E] border-2 border-white -ml-2.5 flex items-center justify-center text-[11.5px] font-extrabold text-[#0F172A]">
                    {merchantLayout ? `${merchants.length}` : `${team.length}`}
                  </div>
                </button>

                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => setIsNotifOpen((v) => !v)}
                    title="Pemberitahuan"
                    className="w-9 h-9 rounded-full bg-[#F3F6FA] hover:bg-[#E2E8F0] transition-colors flex items-center justify-center text-[#475569] cursor-pointer"
                  >
                    <Mail className="w-4 h-4 stroke-[1.8]" />
                  </button>
                  <button
                    onClick={togglePlusAction}
                    title={plusTitle}
                    aria-label={plusTitle}
                    className="w-9 h-9 rounded-full bg-[#F3F6FA] hover:bg-[#E2E8F0] transition-colors flex items-center justify-center text-[#475569] cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4 stroke-[1.8]" />
                  </button>
                </div>
              </div>
            </div>

            {!merchantLayout ? (
              <>
                {/* 2A. TINGKAT PEMBAYARAN (dulu: Performance Evaluation) */}
                <div className="bg-white rounded-[24px] p-5 card-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-[15.5px] font-bold text-[#0F172A]">Tingkat Pembayaran</h2>
                    <button
                      aria-label="Lihat transaksi"
                      onClick={() => goTransactions("Semua")}
                      className="w-8 h-8 rounded-full bg-[#F3F6FA] hover:bg-[#E2E8F0] transition-colors flex items-center justify-center text-[#475569] cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4 stroke-[2]" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2.5 mb-6">
                    <StarIcon />
                    <span className="text-[38px] font-extrabold text-[#0F172A] leading-none tracking-tight">{pct(share7.paid)}</span>
                    <span className="text-[12.5px] font-medium text-[#64748B] ml-1">tagihan lunas, 7 hari</span>
                  </div>

                  <div
                    className="grid gap-1.5 mb-5"
                    style={{
                      gridTemplateColumns: `${Math.max(share7.paid, 0.18) * 100}fr ${Math.max(share7.pending, 0.18) * 100}fr ${Math.max(share7.expired, 0.18) * 100}fr`,
                    }}
                  >
                    {(
                      [
                        { label: "Lunas", value: share7.paid, color: "#2D3FE7" },
                        { label: "Menunggu", value: share7.pending, color: "#22C55E" },
                        { label: "Kedaluwarsa", value: share7.expired, color: "#16325B" },
                      ] as const
                    ).map((b) => (
                      <div className="flex flex-col min-w-0" key={b.label}>
                        <span className="text-[12px] font-bold text-[#0F172A] mb-1.5">{pct(b.value)}</span>
                        <div className="h-[22px] w-full rounded-[5px] mb-2" style={{ background: b.color }} />
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="w-2.5 h-2.5 rounded-[2px] inline-block flex-shrink-0" style={{ background: b.color }} />
                          <span className="text-[11.5px] font-medium text-[#64748B] truncate">{b.label}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-start gap-2 pt-1 text-[#64748B]">
                    <Info className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 stroke-[2]" />
                    <p className="text-[11.5px] leading-[1.45] font-medium">
                      {share7.counts.expired} tagihan kedaluwarsa minggu ini. Tagihan yang tidak dibayar dalam 10 menit otomatis berakhir.
                    </p>
                  </div>
                </div>

                {/* 3A. ASISTEN (dulu: AI Assistant) */}
                <div className="bg-[#2D3FE7] rounded-[24px] p-5 text-white card-shadow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[13px] font-medium text-[#DCE2FF] flex items-center gap-1.5">
                        Hai, {firstName} <span>👋</span>
                      </span>
                      <button
                        title="Buka dokumentasi"
                        onClick={() => setActiveNav("API Key")}
                        className="w-6 h-6 rounded-[6px] border border-white/40 hover:border-white flex items-center justify-center text-white/90 transition-colors cursor-pointer"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2]" />
                      </button>
                    </div>

                    <h3 className="text-[17.5px] font-bold text-white mb-4 tracking-tight">Mau cek apa hari ini?</h3>

                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <button
                        onClick={() => setIsTestInvoiceOpen(true)}
                        className="bg-[#DCE2FF] hover:bg-[#E8ECFF] transition-colors rounded-[16px] p-3.5 text-left flex flex-col justify-between min-h-[100px] cursor-pointer group"
                      >
                        <div className="w-7 h-7 rounded-full bg-[#2D3FE7] flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                          <FileText className="w-3.5 h-3.5 stroke-[2.2]" />
                        </div>
                        <span className="text-[12.5px] font-semibold text-[#0F172A] leading-snug mt-3">Buat Tagihan Uji</span>
                      </button>

                      <button
                        onClick={() => goTransactions("Menunggu")}
                        className="bg-[#DCE2FF] hover:bg-[#E8ECFF] transition-colors rounded-[16px] p-3.5 text-left flex flex-col justify-between min-h-[100px] cursor-pointer group"
                      >
                        <div className="w-7 h-7 rounded-full bg-[#2D3FE7] flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                          <Hourglass className="w-3.5 h-3.5 stroke-[2.2]" />
                        </div>
                        <span className="text-[12.5px] font-semibold text-[#0F172A] leading-snug mt-2">
                          Tagihan
                          <br />
                          Menunggu ({pendingInvoices.length})
                        </span>
                      </button>

                      <button
                        onClick={() => setActiveNav("Analitik")}
                        className="bg-[#DCE2FF] hover:bg-[#E8ECFF] transition-colors rounded-[16px] p-3.5 text-left flex flex-col justify-between min-h-[100px] cursor-pointer group"
                      >
                        <div className="w-7 h-7 rounded-full bg-[#2D3FE7] flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                          <CalendarCheck className="w-3.5 h-3.5 stroke-[2.2]" />
                        </div>
                        <span className="text-[12.5px] font-semibold text-[#0F172A] leading-snug mt-2">
                          Laporan
                          <br />
                          Mingguan
                        </span>
                      </button>

                      <button
                        onClick={() => setActiveNav("API Key")}
                        className="bg-[#DCE2FF] hover:bg-[#E8ECFF] transition-colors rounded-[16px] p-3.5 text-left flex flex-col justify-between min-h-[100px] cursor-pointer group"
                      >
                        <div className="w-7 h-7 rounded-full bg-[#2D3FE7] flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                          <Award className="w-3.5 h-3.5 stroke-[2.2]" />
                        </div>
                        <span className="text-[12.5px] font-semibold text-[#0F172A] leading-snug mt-3">Kelola API Key</span>
                      </button>
                    </div>
                  </div>

                  {assistantReply && (
                    <div className="mb-2.5 px-3 py-1.5 rounded-xl bg-white/15 text-[11.5px] text-white flex items-center gap-1.5" role="status">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] flex-shrink-0" />
                      <span className="truncate">{assistantReply}</span>
                    </div>
                  )}

                  <form onSubmit={handleAssistantSubmit} className="bg-white rounded-[16px] px-4 py-3 flex items-center justify-between shadow-sm">
                    <input
                      id="assistant-search"
                      type="text"
                      value={assistantInput}
                      onChange={(e) => setAssistantInput(e.target.value)}
                      placeholder="Cari order ID atau nominal..."
                      aria-label="Cari transaksi"
                      className="w-full bg-transparent text-[12.5px] font-medium text-[#0F172A] placeholder-[#64748B] focus:outline-none"
                    />
                    <button type="submit" title="Cari" className="text-[#2D3FE7] hover:scale-110 transition-transform ml-2 cursor-pointer flex-shrink-0">
                      <Sparkles className="w-5 h-5 fill-[#2D3FE7]" />
                    </button>
                  </form>
                </div>
              </>
            ) : (
              <>
                {/* 2B. KESEHATAN MERCHANT (dulu: Client Satisfaction) */}
                <div className="bg-white rounded-[24px] p-5 card-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-[15.5px] font-bold text-[#0F172A]">Kesehatan Merchant</h2>
                    <button
                      onClick={() => setMerchantFilter("Perlu Login")}
                      aria-label="Tampilkan merchant yang perlu login"
                      className="w-8 h-8 rounded-full bg-[#F3F6FA] hover:bg-[#E2E8F0] transition-colors flex items-center justify-center text-[#475569] cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4 stroke-[2]" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2.5 mb-6">
                    <StarIcon />
                    <span className="text-[38px] font-extrabold text-[#0F172A] leading-none tracking-tight">
                      {connectedLive.length}/{liveMerchants.length}
                    </span>
                    <span className="text-[12.5px] font-medium text-[#64748B] ml-1">merchant live terhubung</span>
                  </div>

                  {(() => {
                    const total = Math.max(merchants.length, 1);
                    const parts = [
                      { label: "Terhubung", value: merchants.filter((m) => m.status === "connected").length / total, color: "#2D3FE7" },
                      { label: "Menunggu OTP", value: merchants.filter((m) => m.status === "pending_otp").length / total, color: "#22C55E" },
                      { label: "Perlu Login", value: needsLogin.length / total, color: "#16325B" },
                    ];
                    return (
                      <div className="grid gap-1.5 mb-5" style={{ gridTemplateColumns: parts.map((p) => `${Math.max(p.value, 0.18) * 100}fr`).join(" ") }}>
                        {parts.map((p) => (
                          <div className="flex flex-col min-w-0" key={p.label}>
                            <span className="text-[12px] font-bold text-[#0F172A] mb-1.5">{pct(p.value)}</span>
                            <div className="h-[22px] w-full rounded-[5px] mb-2" style={{ background: p.color }} />
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span className="w-2.5 h-2.5 rounded-[2px] inline-block flex-shrink-0" style={{ background: p.color }} />
                              <span className="text-[11.5px] font-medium text-[#64748B] truncate">{p.label}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  })()}

                  <div className="flex items-start gap-2 pt-1 text-[#64748B]">
                    <Info className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 stroke-[2]" />
                    <p className="text-[11.5px] leading-[1.45] font-medium">
                      {needsLogin.length
                        ? `${needsLogin.map((m) => m.name).join(", ")} perlu login OTP ulang supaya pembayaran tetap terdeteksi.`
                        : "Semua merchant terhubung. Sesi diperbarui otomatis oleh gateway."}
                    </p>
                  </div>
                </div>

                {/* 3B. ASISTEN MERCHANT (dulu: CRM AI Assistant) */}
                <div className="bg-[#2D3FE7] rounded-[24px] p-5 text-white card-shadow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[13px] font-medium text-[#DCE2FF] flex items-center gap-1.5">
                        Hai, {firstName} <span>👋</span>
                      </span>
                      <button
                        title="Hubungkan merchant"
                        onClick={() => setIsConnectOpen(true)}
                        className="w-6 h-6 rounded-[6px] border border-white/40 hover:border-white flex items-center justify-center text-white/90 transition-colors cursor-pointer"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2]" />
                      </button>
                    </div>

                    <h3 className="text-[17.5px] font-bold text-white mb-4 tracking-tight">Perlu cek merchant?</h3>

                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <button
                        onClick={() => setIsConnectOpen(true)}
                        className="bg-[#DCE2FF] hover:bg-[#E8ECFF] transition-colors rounded-[16px] p-3.5 text-left flex flex-col justify-between min-h-[100px] cursor-pointer group"
                      >
                        <div className="w-7 h-7 rounded-full bg-[#2D3FE7] flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                          <FileText className="w-3.5 h-3.5 stroke-[2.2]" />
                        </div>
                        <span className="text-[12.5px] font-semibold text-[#0F172A] leading-snug mt-3">Hubungkan Merchant</span>
                      </button>

                      <button
                        onClick={() => setMerchantFilter("Perlu Login")}
                        className="bg-[#DCE2FF] hover:bg-[#E8ECFF] transition-colors rounded-[16px] p-3.5 text-left flex flex-col justify-between min-h-[100px] cursor-pointer group"
                      >
                        <div className="w-7 h-7 rounded-full bg-[#2D3FE7] flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                          <Receipt className="w-3.5 h-3.5 stroke-[2.2]" />
                        </div>
                        <span className="text-[12.5px] font-semibold text-[#0F172A] leading-snug mt-2">
                          Perlu
                          <br />
                          Login ({needsLogin.length})
                        </span>
                      </button>

                      <button
                        onClick={checkAllConnections}
                        className="bg-[#DCE2FF] hover:bg-[#E8ECFF] transition-colors rounded-[16px] p-3.5 text-left flex flex-col justify-between min-h-[100px] cursor-pointer group"
                      >
                        <div className="w-7 h-7 rounded-full bg-[#2D3FE7] flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                          <FileCheck2 className="w-3.5 h-3.5 stroke-[2.2]" />
                        </div>
                        <span className="text-[12.5px] font-semibold text-[#0F172A] leading-snug mt-2">
                          Cek Semua
                          <br />
                          Koneksi
                        </span>
                      </button>

                      <button
                        onClick={showTopMerchant}
                        className="bg-[#DCE2FF] hover:bg-[#E8ECFF] transition-colors rounded-[16px] p-3.5 text-left flex flex-col justify-between min-h-[100px] cursor-pointer group"
                      >
                        <div className="w-7 h-7 rounded-full bg-[#2D3FE7] flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                          <TrendingUp className="w-3.5 h-3.5 stroke-[2.2]" />
                        </div>
                        <span className="text-[12.5px] font-semibold text-[#0F172A] leading-snug mt-3">Merchant Teratas</span>
                      </button>
                    </div>
                  </div>

                  {merchantReply && (
                    <div className="mb-2.5 px-3 py-1.5 rounded-xl bg-white/15 text-[11.5px] text-white flex items-center gap-1.5" role="status">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] flex-shrink-0" />
                      <span className="truncate">{merchantReply}</span>
                    </div>
                  )}

                  <form onSubmit={handleMerchantSubmit} className="bg-white rounded-[16px] px-4 py-3 flex items-center justify-between shadow-sm">
                    <input
                      id="merchant-assistant-search"
                      type="text"
                      value={merchantInput}
                      onChange={(e) => setMerchantInput(e.target.value)}
                      placeholder="Cari nama toko atau store ID...."
                      aria-label="Cari merchant"
                      className="w-full bg-transparent text-[12.5px] font-medium text-[#0F172A] placeholder-[#64748B] focus:outline-none"
                    />
                    <button type="submit" title="Cari merchant" className="text-[#2D3FE7] hover:scale-110 transition-transform ml-2 cursor-pointer flex-shrink-0">
                      <Sparkles className="w-5 h-5 fill-[#2D3FE7]" />
                    </button>
                  </form>
                </div>
              </>
            )}
          </div>

          {/* ============================ KOLOM TENGAH ============================ */}
          <div className="flex flex-col gap-5 min-w-0">
            {/* 1. PIL PEMBERITAHUAN & PENGATURAN */}
            <div className="flex justify-end relative">
              <div className="bg-white rounded-[20px] px-6 py-4 flex items-center gap-7 card-shadow w-full lg:w-[270px] justify-center">
                <button
                  onClick={() => setIsNotifOpen((v) => !v)}
                  aria-expanded={isNotifOpen}
                  className="flex items-center gap-2 text-[13px] font-semibold text-[#1E293B] hover:text-[#2D3FE7] transition-colors cursor-pointer"
                >
                  <span className="relative flex items-center justify-center">
                    <Bell className="w-4 h-4 fill-[#64748B] text-[#64748B]" />
                    {notifications.length > 0 && <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#EF4444] border border-white" />}
                  </span>
                  <span>Pemberitahuan</span>
                </button>

                <button
                  onClick={() => setIsSettingsOpen(true)}
                  className="flex items-center gap-2 text-[13px] font-semibold text-[#1E293B] hover:text-[#2D3FE7] transition-colors cursor-pointer"
                >
                  <Settings className="w-4 h-4 text-[#64748B] stroke-[2.2]" />
                  <span>Pengaturan</span>
                </button>
              </div>

              {isNotifOpen && (
                <div className="absolute right-0 top-[calc(100%+8px)] z-30 w-full lg:w-[340px] bg-white rounded-[20px] p-4 card-shadow border border-[#E2E8F0] animate-fade-in">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">Pemberitahuan</span>
                    <button onClick={() => setIsNotifOpen(false)} aria-label="Tutup" className="text-[#64748B] cursor-pointer">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  {notifications.length === 0 ? (
                    <p className="text-[12px] text-[#64748B] py-3">Tidak ada yang perlu ditindaklanjuti.</p>
                  ) : (
                    <ul className="divide-y divide-dashed divide-[#E2E8F0]">
                      {notifications.map((n) => (
                        <li key={n.id} className="py-2.5 flex items-start gap-2 text-[12.5px] text-[#334155]">
                          <span className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${n.tone === "bad" ? "bg-[#EF4444]" : "bg-[#F59E0B]"}`} />
                          {n.text}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            {activeNav === "Ringkasan" && (
              <>
                {/* 2A. KPI */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="bg-white rounded-[24px] p-5 card-shadow flex flex-col justify-between min-h-[128px]">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-medium text-[#64748B]">Volume Lunas (7 hari)</span>
                      <div className="w-8 h-8 rounded-full bg-[#2D3FE7] flex items-center justify-center text-white">
                        <Wallet className="w-4 h-4 stroke-[2]" />
                      </div>
                    </div>
                    <div className="text-[20px] font-extrabold text-[#0F172A] tracking-tight my-1">{rupiah(volThisWeek)}</div>
                    <div className="flex items-center justify-between text-[12px] gap-2">
                      <span className="text-[#64748B] font-medium truncate">Minggu lalu: {rupiah(volLastWeek)}</span>
                      <Delta current={volThisWeek} previous={volLastWeek} />
                    </div>
                  </div>

                  <div className="bg-white rounded-[24px] p-5 card-shadow flex flex-col justify-between min-h-[128px]">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-medium text-[#64748B]">Transaksi Lunas (7 hari)</span>
                      <div className="w-8 h-8 rounded-full bg-[#2D3FE7] flex items-center justify-center text-white">
                        <Briefcase className="w-4 h-4 stroke-[2]" />
                      </div>
                    </div>
                    <div className="text-[20px] font-extrabold text-[#0F172A] tracking-tight my-1">{txThisWeek} Transaksi</div>
                    <div className="flex items-center justify-between text-[12px] gap-2">
                      <span className="text-[#64748B] font-medium">Minggu lalu: {txLastWeek}</span>
                      <span className={`${txThisWeek >= txLastWeek ? "text-[#22C55E]" : "text-[#EF4444]"} font-bold flex items-center gap-1`}>
                        {txThisWeek >= txLastWeek ? "+" : "-"}
                        {Math.abs(txThisWeek - txLastWeek)} <span className="text-[10px]">{txThisWeek >= txLastWeek ? "▲" : "▼"}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* 3A. VOLUME MINGGUAN */}
                <div className="bg-white rounded-[24px] p-5 sm:p-6 card-shadow">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-[16px] font-bold text-[#0F172A]">Volume Mingguan</h2>
                    <button
                      aria-label="Buka analitik"
                      onClick={() => setActiveNav("Analitik")}
                      className="w-8 h-8 rounded-full bg-[#F3F6FA] hover:bg-[#E2E8F0] transition-colors flex items-center justify-center text-[#475569] cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4 stroke-[2]" />
                    </button>
                  </div>
                  <PillBars bars={weeks} selectedId={selectedWeekId} onSelect={setSelectedWeekId} />
                </div>

                {/* 4A. TRANSAKSI TERBARU (dulu: Manage Projects) */}
                <div className="bg-white rounded-[24px] p-5 sm:p-6 card-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <h2 className="text-[16px] font-bold text-[#0F172A]">Transaksi Terbaru</h2>
                    <FilterTabs
                      tabs={(["Menunggu", "Lunas", "Kedaluwarsa", "Semua"] as const).map((l) => ({ label: l, count: invoiceCounts[l] }))}
                      value={invoiceFilter}
                      onChange={setInvoiceFilter}
                    />
                  </div>
                  <InvoiceTable
                    rows={invoices.filter((i) => !FILTER_STATUS[invoiceFilter] || i.status === FILTER_STATUS[invoiceFilter]).slice(0, 5)}
                    appName={appName}
                    merchantName={merchantName}
                    onOpen={setSelectedInvoice}
                    empty="Tidak ada tagihan dengan status ini."
                  />
                  <div className="mt-3 text-right">
                    <button onClick={() => goTransactions(invoiceFilter)} className="text-[12.5px] font-bold text-[#2D3FE7] hover:underline cursor-pointer">
                      Lihat semua transaksi
                    </button>
                  </div>
                </div>
              </>
            )}

            {activeNav === "Transaksi" && (
              <div className="bg-white rounded-[24px] p-5 sm:p-6 card-shadow">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h2 className="text-[16px] font-bold text-[#0F172A]">Semua Transaksi</h2>
                    <div className="flex items-center bg-[#F3F6FA] rounded-full px-3 py-1.5 text-[#64748B]">
                      <Search className="w-3.5 h-3.5 mr-1.5 stroke-[2]" />
                      <input
                        id="tx-search"
                        type="text"
                        value={txSearch}
                        onChange={(e) => {
                          setTxSearch(e.target.value);
                          setTxPage(0);
                        }}
                        placeholder="Order ID, nominal, aplikasi..."
                        aria-label="Cari transaksi"
                        className="bg-transparent text-[11.5px] font-medium text-[#0F172A] placeholder-[#64748B] focus:outline-none w-[170px]"
                      />
                    </div>
                  </div>
                  <FilterTabs
                    tabs={(["Menunggu", "Lunas", "Kedaluwarsa", "Semua"] as const).map((l) => ({ label: l, count: invoiceCounts[l] }))}
                    value={invoiceFilter}
                    onChange={(v) => {
                      setInvoiceFilter(v);
                      setTxPage(0);
                    }}
                  />
                </div>
                <InvoiceTable
                  rows={filteredInvoices.slice(page * PAGE, page * PAGE + PAGE)}
                  appName={appName}
                  merchantName={merchantName}
                  onOpen={setSelectedInvoice}
                  empty="Tidak ada transaksi yang cocok. Coba ubah kata kunci atau filter."
                />
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#64748B]">
                  <span>
                    {filteredInvoices.length} transaksi · halaman {page + 1} dari {pageCount}
                  </span>
                  <div className="flex gap-2">
                    <button className={softBtn} disabled={page === 0} onClick={() => setTxPage(page - 1)}>
                      Sebelumnya
                    </button>
                    <button className={softBtn} disabled={page >= pageCount - 1} onClick={() => setTxPage(page + 1)}>
                      Berikutnya
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeNav === "API Key" && (
              <>
                <div className="bg-white rounded-[24px] p-5 sm:p-6 card-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <h2 className="text-[16px] font-bold text-[#0F172A]">Aplikasi & API Key</h2>
                    <button className={`${primaryBtn} inline-flex items-center gap-2`} onClick={() => setIsCreateAppOpen(true)}>
                      <KeyRound className="w-4 h-4" /> Buat API key
                    </button>
                  </div>
                  <div className="w-full overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[560px]">
                      <thead>
                        <tr className="border-b border-dashed border-[#E2E8F0] text-[12px] font-medium text-[#64748B]">
                          <th className="pb-3 font-medium">Aplikasi</th>
                          <th className="pb-3 font-medium">API key</th>
                          <th className="pb-3 font-medium">Terakhir dipakai</th>
                          <th className="pb-3 font-medium text-right">Webhook</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-dashed divide-[#E2E8F0]">
                        {apps.map((a) => (
                          <tr key={a.id}>
                            <td className="py-3.5 pr-2">
                              <div className="flex items-center gap-2">
                                <span className="text-[13px] font-bold text-[#0F172A]">{a.name}</span>
                                <ModeTag mode={a.mode} />
                              </div>
                              <div className="text-[11.5px] font-medium text-[#64748B] mt-0.5">{merchantName(a.merchantId)}</div>
                            </td>
                            <td className="py-3.5 pr-2 font-mono text-[12px] text-[#334155]">{a.keyPreview}</td>
                            <td className="py-3.5 pr-2 text-[12.5px] text-[#1E293B]">{timeAgo(a.lastUsedAt)}</td>
                            <td className="py-3.5 text-right">
                              {a.webhookUrl ? (
                                <span className="inline-block bg-[#DCFCE7] text-[#16A34A] text-[11px] font-bold px-3 py-1 rounded-full">Aktif</span>
                              ) : (
                                <span className="inline-block bg-[#FEF3C7] text-[#D97706] text-[11px] font-bold px-3 py-1 rounded-full">Belum diatur</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-4 text-[11.5px] text-[#64748B] flex items-start gap-2">
                    <Info className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" /> API key hanya tampil sekali saat dibuat. Gateway menyimpan hash-nya saja, jadi key yang hilang harus dibuat ulang.
                  </p>
                </div>

                <div className="bg-white rounded-[24px] p-5 sm:p-6 card-shadow">
                  <h2 className="text-[16px] font-bold text-[#0F172A] mb-1">Mulai dalam 3 langkah</h2>
                  <p className="text-[12.5px] text-[#64748B] mb-4">Panggil dari server aplikasimu, jangan dari browser.</p>
                  <ol className="space-y-3 text-[12.5px] text-[#334155] mb-4 list-decimal pl-5">
                    <li>Simpan API key di env server: <code className="font-mono bg-[#F3F6FA] px-1.5 py-0.5 rounded">PAYMENT_GATEWAY_KEY</code></li>
                    <li>Buat tagihan, tampilkan QR dari <code className="font-mono bg-[#F3F6FA] px-1.5 py-0.5 rounded">qris_string</code></li>
                    <li>Cek status tiap 3 detik sampai <code className="font-mono bg-[#F3F6FA] px-1.5 py-0.5 rounded">paid</code> atau <code className="font-mono bg-[#F3F6FA] px-1.5 py-0.5 rounded">expired</code></li>
                  </ol>
                  <CodeBlock
                    code={`curl -X POST https://crave-payment-services-57oz.vercel.app/api/v2/invoices \\
  -H "Authorization: Bearer $PAYMENT_GATEWAY_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"order_id":"INV-001","amount":25000,"expires_in_minutes":10}'`}
                  />
                </div>
              </>
            )}

            {activeNav === "Analitik" && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="bg-white rounded-[24px] p-5 card-shadow flex flex-col justify-between min-h-[128px]">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-medium text-[#64748B]">Volume Lunas (30 hari)</span>
                      <div className="w-8 h-8 rounded-full bg-[#2D3FE7] flex items-center justify-center text-white">
                        <Wallet className="w-4 h-4 stroke-[2]" />
                      </div>
                    </div>
                    <div className="text-[20px] font-extrabold text-[#0F172A] tracking-tight my-1">{rupiah(vol30)}</div>
                    <div className="flex items-center justify-between text-[12px] gap-2">
                      <span className="text-[#64748B] font-medium truncate">30 hari sebelumnya: {rupiahShort(volPrev30)}</span>
                      <Delta current={vol30} previous={volPrev30} />
                    </div>
                  </div>
                  <div className="bg-white rounded-[24px] p-5 card-shadow flex flex-col justify-between min-h-[128px]">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-medium text-[#64748B]">Rata-rata per Transaksi</span>
                      <div className="w-8 h-8 rounded-full bg-[#2D3FE7] flex items-center justify-center text-white">
                        <Briefcase className="w-4 h-4 stroke-[2]" />
                      </div>
                    </div>
                    <div className="text-[20px] font-extrabold text-[#0F172A] tracking-tight my-1">
                      {rupiah(vol30 / Math.max(countPaid(invoices, NOW - 30 * DAY_MS), 1))}
                    </div>
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="text-[#64748B] font-medium">{countPaid(invoices, NOW - 30 * DAY_MS)} transaksi lunas, 30 hari</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-[24px] p-5 sm:p-6 card-shadow">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-[16px] font-bold text-[#0F172A]">Volume Mingguan</h2>
                  </div>
                  <PillBars bars={weeks} selectedId={selectedWeekId} onSelect={setSelectedWeekId} />
                </div>

                <div className="bg-white rounded-[24px] p-5 sm:p-6 card-shadow">
                  <h2 className="text-[16px] font-bold text-[#0F172A] mb-4">Per Aplikasi (30 hari, live)</h2>
                  <div className="w-full overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[480px]">
                      <thead>
                        <tr className="border-b border-dashed border-[#E2E8F0] text-[12px] font-medium text-[#64748B]">
                          <th className="pb-3 font-medium">Aplikasi</th>
                          <th className="pb-3 font-medium text-right">Volume</th>
                          <th className="pb-3 font-medium text-right">Porsi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-dashed divide-[#E2E8F0]">
                        {appShare.map((r) => (
                          <tr key={r.app.id}>
                            <td className="py-3.5 text-[13px] font-bold">{r.app.name}</td>
                            <td className="py-3.5 text-right text-[12.5px] font-bold tabular-nums">{rupiah(r.amount)}</td>
                            <td className="py-3.5 text-right text-[12.5px] text-[#64748B] tabular-nums">{pct(r.share)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}

            {merchantLayout && (
              <>
                {/* 2B. KPI MERCHANT */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="bg-white rounded-[24px] p-5 card-shadow flex flex-col justify-between min-h-[128px]">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-medium text-[#64748B]">Volume Semua Merchant (30 hari)</span>
                      <div className="w-8 h-8 rounded-full bg-[#2D3FE7] flex items-center justify-center text-white">
                        <Wallet className="w-4 h-4 stroke-[2]" />
                      </div>
                    </div>
                    <div className="text-[20px] font-extrabold text-[#0F172A] tracking-tight my-1">{rupiah(vol30)}</div>
                    <div className="flex items-center justify-between text-[12px] gap-2">
                      <span className="text-[#64748B] font-medium truncate">Sebelumnya: {rupiahShort(volPrev30)}</span>
                      <Delta current={vol30} previous={volPrev30} />
                    </div>
                  </div>

                  <div className="bg-white rounded-[24px] p-5 card-shadow flex flex-col justify-between min-h-[128px]">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-medium text-[#64748B]">Merchant Terhubung</span>
                      <div className="w-8 h-8 rounded-full bg-[#2D3FE7] flex items-center justify-center text-white">
                        <Building2 className="w-4 h-4 stroke-[2]" />
                      </div>
                    </div>
                    <div className="text-[20px] font-extrabold text-[#0F172A] tracking-tight my-1">
                      {merchants.filter((m) => m.status === "connected").length} Merchant
                    </div>
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="text-[#64748B] font-medium">Bulan ini: {newMerchantsThisMonth} baru</span>
                      <span className="text-[#22C55E] font-bold flex items-center gap-1">
                        +{newMerchantsThisMonth} <span className="text-[10px]">▲</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* 3B. VOLUME PER MERCHANT */}
                <div className="bg-white rounded-[24px] p-5 sm:p-6 card-shadow">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-[16px] font-bold text-[#0F172A]">Volume per Merchant (30 hari)</h2>
                    <button
                      aria-label="Buka transaksi"
                      onClick={() => goTransactions("Lunas")}
                      className="w-8 h-8 rounded-full bg-[#F3F6FA] hover:bg-[#E2E8F0] transition-colors flex items-center justify-center text-[#475569] cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4 stroke-[2]" />
                    </button>
                  </div>
                  <PillBars bars={mBars} selectedId={selectedMerchantBarId} onSelect={setSelectedMerchantBarId} />
                </div>

                {/* 4B. DAFTAR MERCHANT (dulu: Manage Clients) */}
                <div className="bg-white rounded-[24px] p-5 sm:p-6 card-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <h2 className="text-[16px] font-bold text-[#0F172A]">Daftar Merchant</h2>
                      <div className="hidden sm:flex items-center bg-[#F3F6FA] rounded-full px-3 py-1.5 text-[#64748B]">
                        <Search className="w-3.5 h-3.5 mr-1.5 stroke-[2]" />
                        <input
                          id="merchant-search"
                          type="text"
                          value={merchantSearch}
                          onChange={(e) => setMerchantSearch(e.target.value)}
                          placeholder="Cari merchant..."
                          aria-label="Cari merchant"
                          className="bg-transparent text-[11.5px] font-medium text-[#0F172A] placeholder-[#64748B] focus:outline-none w-[110px]"
                        />
                      </div>
                    </div>
                    <FilterTabs
                      tabs={(["Semua", "Live", "Test", "Perlu Login"] as const).map((l) => ({ label: l, count: merchantCounts[l] }))}
                      value={merchantFilter}
                      onChange={setMerchantFilter}
                    />
                  </div>

                  <div className="w-full overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[520px]">
                      <thead>
                        <tr className="border-b border-dashed border-[#E2E8F0] text-[12px] font-medium text-[#64748B]">
                          <th className="pb-3 font-medium w-[32%]">Merchant</th>
                          <th className="pb-3 font-medium w-[31%]">Toko & Aplikasi</th>
                          <th className="pb-3 font-medium w-[21%]">Volume 30 hari</th>
                          <th className="pb-3 font-medium text-right w-[16%]">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-dashed divide-[#E2E8F0]">
                        {filteredMerchants.length === 0 && (
                          <tr>
                            <td colSpan={4} className="py-6 text-center text-[12.5px] text-[#64748B]">
                              Tidak ada merchant yang cocok.
                            </td>
                          </tr>
                        )}
                        {filteredMerchants.map((m) => (
                          <tr
                            key={m.id}
                            tabIndex={0}
                            onClick={() => setSelectedMerchant(m)}
                            onKeyDown={(e) => e.key === "Enter" && setSelectedMerchant(m)}
                            className="group hover:bg-[#F8FAFC] transition-colors cursor-pointer outline-none focus-visible:bg-[#F8FAFC]"
                          >
                            <td className="py-3.5 pr-2">
                              <div className="flex items-center gap-2.5">
                                {renderAvatar(m.avatarType)}
                                <div>
                                  <div className="text-[13px] font-bold text-[#0F172A] group-hover:text-[#2D3FE7] transition-colors leading-tight">{m.name}</div>
                                  <div className="text-[11.5px] font-medium text-[#64748B] mt-0.5">{m.handle}</div>
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 pr-2">
                              <div className="text-[13px] font-bold text-[#0F172A] leading-tight">Store {m.storeId}</div>
                              <div className="text-[11.5px] font-medium text-[#64748B] mt-0.5">
                                {apps.filter((a) => a.merchantId === m.id).map((a) => a.name).join(", ") || "Belum ada aplikasi"}
                              </div>
                            </td>
                            <td className="py-3.5 pr-2">
                              <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#1E293B]">
                                <Calendar className="w-4 h-4 text-[#64748B] stroke-[1.8]" />
                                <span>{rupiahShort(merchantVolume(m.id))}</span>
                              </div>
                            </td>
                            <td className="py-3.5 text-right">
                              {m.status === "connected" ? (
                                <span className="inline-block bg-[#DCFCE7] text-[#16A34A] text-[11px] font-bold px-3 py-1 rounded-full whitespace-nowrap">
                                  {MERCHANT_STATUS_LABEL[m.status]}
                                </span>
                              ) : (
                                <span className="inline-block bg-[#FEF3C7] text-[#D97706] text-[11px] font-bold px-3 py-1 rounded-full whitespace-nowrap">
                                  {MERCHANT_STATUS_LABEL[m.status]}
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* ============================ KOLOM KANAN ============================ */}
          <div className="flex flex-col gap-5">
            {/* 1. PROFIL */}
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen((v) => !v)}
                aria-expanded={isProfileOpen}
                className="w-full bg-white rounded-[20px] px-4 py-2.5 flex items-center justify-between card-shadow cursor-pointer hover:bg-[#FAFBFD] transition-colors text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <OwnerAvatar />
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-bold text-[#0F172A] leading-tight truncate">{organization.owner.name}</div>
                    <div className="text-[11.5px] font-medium text-[#64748B] mt-0.5 truncate">{organization.owner.email}</div>
                  </div>
                </div>
                <ChevronDown className="w-4 h-4 text-[#64748B] mr-1 stroke-[2] flex-shrink-0" />
              </button>
              {isProfileOpen && (
                <div className="absolute right-0 top-[calc(100%+8px)] z-30 w-full bg-white rounded-[16px] p-2 card-shadow border border-[#E2E8F0] animate-fade-in">
                  <div className="px-3 py-2 text-[11.5px] text-[#64748B]">
                    Organisasi: <b className="text-[#0F172A]">{organization.name}</b>
                  </div>
                  <button className="w-full text-left px-3 py-2 rounded-[10px] text-[12.5px] font-semibold hover:bg-[#F3F6FA] cursor-pointer" onClick={() => { setIsProfileOpen(false); setIsSettingsOpen(true); }}>
                    Pengaturan & tim
                  </button>
                  <Link to="/" className="block px-3 py-2 rounded-[10px] text-[12.5px] font-semibold hover:bg-[#F3F6FA]">
                    Keluar dari demo
                  </Link>
                </div>
              )}
            </div>

            {!merchantLayout ? (
              <>
                {/* 2A. MERCHANT AKTIF */}
                <div className="bg-white rounded-[24px] p-5 card-shadow flex flex-col justify-between min-h-[128px]">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-medium text-[#64748B]">Merchant Aktif</span>
                    <div className="w-8 h-8 rounded-full bg-[#2D3FE7] flex items-center justify-center text-white">
                      <Contact className="w-4 h-4 stroke-[2]" />
                    </div>
                  </div>
                  <div className="text-[20px] font-extrabold text-[#0F172A] tracking-tight my-1">{connectedLive.length} Merchant</div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-[#64748B] font-medium">{needsLogin.length ? `${needsLogin.length} perlu login ulang` : "Semua terhubung"}</span>
                    <button onClick={() => setActiveNav("Merchant")} className="text-[#2D3FE7] font-bold cursor-pointer hover:underline">
                      Kelola
                    </button>
                  </div>
                </div>

                {/* 3A. STATUS TAGIHAN (dulu: Progress) */}
                <div className="bg-white rounded-[24px] p-5 sm:p-6 card-shadow flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-[16px] font-bold text-[#0F172A]">Status Tagihan</h2>
                    <button
                      aria-label="Lihat tagihan"
                      onClick={() => goTransactions("Semua")}
                      className="w-8 h-8 rounded-full bg-[#F3F6FA] hover:bg-[#E2E8F0] transition-colors flex items-center justify-center text-[#475569] cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4 stroke-[2]" />
                    </button>
                  </div>

                  <div className="my-2">
                    <ProgressDonutChart
                      centerValue={pct(share30.paid)}
                      centerLabel="Lunas, 30 hari"
                      segments={[
                        { share: share30.paid, color: "#2D3FE7", outer: 91 },
                        { share: share30.pending, color: "#22C55E", outer: 94 },
                        { share: share30.expired, color: "#16325B", outer: 87 },
                      ]}
                    />
                  </div>

                  <div className="flex items-center justify-between pt-3 px-1 gap-2">
                    {(
                      [
                        { label: "Lunas", value: share30.paid, color: "#2D3FE7" },
                        { label: "Menunggu", value: share30.pending, color: "#22C55E" },
                        { label: "Kedaluwarsa", value: share30.expired, color: "#16325B" },
                      ] as const
                    ).map((l) => (
                      <div className="flex items-center gap-2" key={l.label}>
                        <span className="w-3 h-3 rounded-[3px] inline-block flex-shrink-0" style={{ background: l.color }} />
                        <div>
                          <div className="text-[11px] font-medium text-[#64748B] leading-none">{l.label}</div>
                          <div className="text-[13px] font-extrabold text-[#0F172A] mt-1">{pct(l.value)}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4A. KARTU PROMO */}
                <div className="bg-[#2D3FE7] rounded-[24px] pt-5 px-5 pb-0 text-white card-shadow overflow-hidden flex flex-col justify-between">
                  <div>
                    <h3 className="text-[16.5px] font-bold leading-[1.35] tracking-tight">
                      Sambungkan aplikasimu
                      <br />
                      dalam 10 menit
                    </h3>
                    <button
                      onClick={() => setActiveNav("API Key")}
                      className="mt-3.5 bg-[#22C55E] hover:bg-[#16A34A] transition-colors text-[#0F172A] text-[12px] font-bold px-3.5 py-2 rounded-[10px] inline-flex items-center gap-2 cursor-pointer shadow-sm"
                    >
                      <span>Lihat Panduan</span>
                      <span className="w-4 h-4 rounded-full border border-[#0F172A] flex items-center justify-center">
                        <ChevronRight className="w-3 h-3 stroke-[2.5]" />
                      </span>
                    </button>
                  </div>
                  <div className="-mx-3 -mb-1">
                    <PromoIllustration />
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* 2B. TAGIHAN MENUNGGU (dulu: Pending Invoices) */}
                <div className="bg-white rounded-[24px] p-5 card-shadow flex flex-col justify-between min-h-[128px]">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-medium text-[#64748B]">Tagihan Menunggu</span>
                    <div className="w-8 h-8 rounded-full bg-[#2D3FE7] flex items-center justify-center text-white">
                      <Contact className="w-4 h-4 stroke-[2]" />
                    </div>
                  </div>
                  <div className="text-[20px] font-extrabold text-[#0F172A] tracking-tight my-1">{rupiah(pendingInvoices.reduce((s, i) => s + i.amount, 0))}</div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-[#64748B] font-medium">{pendingInvoices.length} tagihan aktif</span>
                    <button onClick={() => goTransactions("Menunggu")} className="text-[#2D3FE7] font-bold cursor-pointer hover:underline">
                      Lihat
                    </button>
                  </div>
                </div>

                {/* 3B. PORSI PER APLIKASI (dulu: Retention) */}
                <div className="bg-white rounded-[24px] p-5 sm:p-6 card-shadow flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-[16px] font-bold text-[#0F172A]">Porsi per Aplikasi</h2>
                    <button
                      aria-label="Buka analitik"
                      onClick={() => setActiveNav("Analitik")}
                      className="w-8 h-8 rounded-full bg-[#F3F6FA] hover:bg-[#E2E8F0] transition-colors flex items-center justify-center text-[#475569] cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4 stroke-[2]" />
                    </button>
                  </div>
                  <div className="my-2">
                    <ClientRetentionDonutChart
                      centerValue={rupiahShort(vol30)}
                      centerLabel="Volume 30 hari"
                      segments={appShare.slice(0, 3).map((r, i) => ({
                        share: r.share,
                        color: ["#2D3FE7", "#22C55E", "#16325B"][i]!,
                        outer: [91, 94, 87][i]!,
                      }))}
                    />
                  </div>
                  <div className="flex items-center justify-between pt-3 px-1 gap-2">
                    {appShare.slice(0, 3).map((r, i) => (
                      <div className="flex items-center gap-2 min-w-0" key={r.app.id}>
                        <span className="w-3 h-3 rounded-[3px] inline-block flex-shrink-0" style={{ background: ["#2D3FE7", "#22C55E", "#16325B"][i] }} />
                        <div className="min-w-0">
                          <div className="text-[11px] font-medium text-[#64748B] leading-none truncate">{r.app.name}</div>
                          <div className="text-[13px] font-extrabold text-[#0F172A] mt-1">{pct(r.share)}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4B. ONBOARDING MERCHANT */}
                <div className="bg-[#2D3FE7] rounded-[24px] pt-5 px-5 pb-0 text-white card-shadow overflow-hidden flex flex-col justify-between">
                  <div>
                    <h3 className="text-[16.5px] font-bold leading-[1.35] tracking-tight">
                      Tambah toko ShopeePay
                      <br />
                      lewat OTP
                    </h3>
                    <button
                      onClick={() => setIsConnectOpen(true)}
                      className="mt-3.5 bg-[#22C55E] hover:bg-[#16A34A] transition-colors text-[#0F172A] text-[12px] font-bold px-3.5 py-2 rounded-[10px] inline-flex items-center gap-2 cursor-pointer shadow-sm"
                    >
                      <span>Hubungkan Merchant</span>
                      <span className="w-4 h-4 rounded-full border border-[#0F172A] flex items-center justify-center">
                        <ChevronRight className="w-3 h-3 stroke-[2.5]" />
                      </span>
                    </button>
                  </div>
                  <div className="-mx-3 -mb-1">
                    <ClientOnboardingIllustration />
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* ============================ MODAL ============================ */}
      {selectedMerchant && (
        <Modal
          onClose={() => setSelectedMerchant(null)}
          title={
            <div className="flex items-center gap-3">
              {renderAvatar(selectedMerchant.avatarType)}
              <div className="min-w-0">
                <h3 className="text-[17px] font-extrabold text-[#0F172A]">{selectedMerchant.name}</h3>
                <p className="text-[12.5px] font-medium text-[#64748B] truncate">
                  {selectedMerchant.handle} • Store {selectedMerchant.storeId}
                </p>
              </div>
            </div>
          }
        >
          <div className="grid grid-cols-2 gap-3 bg-[#F3F6FA] rounded-[16px] p-3.5 mb-4">
            <div>
              <span className="text-[11px] font-medium text-[#64748B]">Volume 30 hari</span>
              <div className="text-[14.5px] font-extrabold text-[#0F172A] mt-0.5">{rupiah(merchantVolume(selectedMerchant.id))}</div>
            </div>
            <div>
              <span className="text-[11px] font-medium text-[#64748B]">Koneksi Shopee</span>
              <div className={`text-[14.5px] font-extrabold mt-0.5 ${selectedMerchant.status === "connected" ? "text-[#22C55E]" : "text-[#D97706]"}`}>
                {MERCHANT_STATUS_LABEL[selectedMerchant.status]}
              </div>
            </div>
          </div>

          <div className="space-y-2.5 text-[12.5px] text-[#334155] mb-5">
            <div className="flex items-center justify-between gap-3 py-1.5 border-b border-dashed border-[#E2E8F0]">
              <span className="text-[#64748B] flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> Email</span>
              <span className="font-semibold text-[#0F172A] truncate">{selectedMerchant.email}</span>
            </div>
            <div className="flex items-center justify-between gap-3 py-1.5 border-b border-dashed border-[#E2E8F0]">
              <span className="text-[#64748B] flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> Nomor Shopee</span>
              <span className="font-semibold text-[#0F172A]">{selectedMerchant.phone}</span>
            </div>
            <div className="flex items-center justify-between gap-3 py-1.5 border-b border-dashed border-[#E2E8F0]">
              <span className="text-[#64748B] flex items-center gap-2"><Globe className="w-3.5 h-3.5" /> ID gateway</span>
              <span className="font-mono text-[11.5px] text-[#2D3FE7] truncate">{selectedMerchant.id}</span>
            </div>
            <div className="flex items-center justify-between gap-3 py-1.5">
              <span className="text-[#64748B] flex items-center gap-2"><QrCode className="w-3.5 h-3.5" /> QRIS statis</span>
              <span className="font-semibold text-[#0F172A]">{selectedMerchant.qrisSet ? "Sudah diatur" : "Belum diatur"}</span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 flex-wrap">
            {selectedMerchant.status !== "connected" && (
              <button
                onClick={() => {
                  setSelectedMerchant(null);
                  setIsConnectOpen(true);
                }}
                className="px-4 py-2 rounded-[12px] bg-[#DCE2FF] text-[#2D3FE7] text-[12.5px] font-bold hover:bg-[#C7D2FE] transition-colors cursor-pointer"
              >
                Login Ulang (OTP)
              </button>
            )}
            <button onClick={() => setSelectedMerchant(null)} className={primaryBtn}>
              Selesai
            </button>
          </div>
        </Modal>
      )}

      {isConnectOpen && (
        <ConnectMerchantModal
          onClose={() => setIsConnectOpen(false)}
          onConnected={(m) => {
            setMerchants((list) => {
              const exists = list.find((x) => x.phone === m.phone);
              return exists ? list.map((x) => (x.phone === m.phone ? { ...x, status: "connected" } : x)) : [m, ...list];
            });
            setIsConnectOpen(false);
            setActiveNav("Merchant");
            flash(setMerchantReply, `${m.name} terhubung ke gateway`);
          }}
          avatarFor={(n) => (["sophie", "sam", "alex", "maya"] as const)[n % 4]!}
          count={merchants.length}
        />
      )}

      {selectedInvoice && (
        <Modal
          onClose={() => setSelectedInvoice(null)}
          title={
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-[17px] font-extrabold text-[#0F172A]">{selectedInvoice.orderId}</h3>
                <ModeTag mode={selectedInvoice.mode} />
              </div>
              <p className="text-[12.5px] font-medium text-[#64748B]">
                {appName(selectedInvoice.appId)} • {merchantName(selectedInvoice.merchantId)}
              </p>
            </div>
          }
        >
          <div className="grid grid-cols-2 gap-3 bg-[#F3F6FA] rounded-[16px] p-3.5 mb-4">
            <div>
              <span className="text-[11px] font-medium text-[#64748B]">Nominal</span>
              <div className="text-[14.5px] font-extrabold text-[#0F172A] mt-0.5">{rupiah(selectedInvoice.amount)}</div>
            </div>
            <div>
              <span className="text-[11px] font-medium text-[#64748B]">Status</span>
              <div className="mt-1">
                <StatusPill status={selectedInvoice.status} />
              </div>
            </div>
          </div>
          <ol className="space-y-2.5 text-[12.5px] mb-5">
            <li className="flex items-center justify-between py-1.5 border-b border-dashed border-[#E2E8F0]">
              <span className="text-[#64748B]">Tagihan dibuat</span>
              <span className="font-semibold">{dateTime(selectedInvoice.createdAt)}</span>
            </li>
            <li className="flex items-center justify-between py-1.5 border-b border-dashed border-[#E2E8F0]">
              <span className="text-[#64748B]">{selectedInvoice.status === "paid" ? "Dibayar" : "Berakhir"}</span>
              <span className="font-semibold">
                {selectedInvoice.paidAt
                  ? dateTime(selectedInvoice.paidAt)
                  : dateTime(new Date(Date.parse(selectedInvoice.createdAt) + 10 * 60_000).toISOString())}
              </span>
            </li>
            <li className="flex items-center justify-between py-1.5 border-b border-dashed border-[#E2E8F0]">
              <span className="text-[#64748B]">ID transaksi Shopee</span>
              <span className="font-mono text-[11.5px]">{selectedInvoice.transactionId ?? "-"}</span>
            </li>
            <li className="flex items-center justify-between py-1.5">
              <span className="text-[#64748B]">ID tagihan</span>
              <span className="font-mono text-[11.5px]">{selectedInvoice.id}</span>
            </li>
          </ol>
          <div className="flex items-center justify-end gap-2.5 flex-wrap">
            {selectedInvoice.mode === "test" && selectedInvoice.status === "pending" && (
              <button
                onClick={() => simulatePay(selectedInvoice)}
                className="px-4 py-2 rounded-[12px] bg-[#DCE2FF] text-[#2D3FE7] text-[12.5px] font-bold hover:bg-[#C7D2FE] transition-colors cursor-pointer"
              >
                Simulasikan Bayar
              </button>
            )}
            <button onClick={() => setSelectedInvoice(null)} className={primaryBtn}>
              Selesai
            </button>
          </div>
        </Modal>
      )}

      {isTestInvoiceOpen && (
        <TestInvoiceModal
          apps={apps.filter((a) => a.mode === "test")}
          onClose={() => setIsTestInvoiceOpen(false)}
          onCreate={(appId, amount) => {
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
          }}
        />
      )}

      {isCreateAppOpen && (
        <CreateAppModal
          merchants={merchants.filter((m) => m.status === "connected")}
          onClose={() => setIsCreateAppOpen(false)}
          onCreate={(name, merchantId, mode) => {
            const key = newDemoKey(mode);
            const app: AppItem = {
              id: `app_${Date.now().toString(36)}`,
              name,
              merchantId,
              mode,
              keyPreview: `${key.slice(0, 13)}…${key.slice(-4)}`,
              createdAt: new Date().toISOString(),
              lastUsedAt: null,
              webhookUrl: null,
            };
            setApps((list) => [app, ...list]);
            setIsCreateAppOpen(false);
            setRevealedKey({ app, key });
            setActiveNav("API Key");
          }}
        />
      )}

      {revealedKey && (
        <Modal
          onClose={() => setRevealedKey(null)}
          title={
            <div>
              <h3 className="text-[17px] font-extrabold text-[#0F172A]">API key untuk {revealedKey.app.name}</h3>
              <p className="text-[12.5px] font-medium text-[#64748B]">Salin sekarang. Key ini tidak akan ditampilkan lagi.</p>
            </div>
          }
        >
          <CodeBlock code={revealedKey.key} />
          <p className="mt-3 text-[11.5px] text-[#92400E] bg-[#FEF3C7] rounded-[12px] px-3 py-2">
            Mode demo: key ini hanya contoh dan tidak berlaku di gateway.
          </p>
          <div className="mt-5 flex justify-end">
            <button onClick={() => setRevealedKey(null)} className={primaryBtn}>
              Sudah saya simpan
            </button>
          </div>
        </Modal>
      )}

      {isSettingsOpen && (
        <Modal
          wide
          onClose={() => setIsSettingsOpen(false)}
          title={
            <div>
              <h3 className="text-[17px] font-extrabold text-[#0F172A]">Pengaturan organisasi</h3>
              <p className="text-[12.5px] font-medium text-[#64748B]">{organization.name}</p>
            </div>
          }
        >
          <h4 className="text-[13px] font-bold mb-2">Anggota tim</h4>
          <ul className="divide-y divide-dashed divide-[#E2E8F0] mb-5">
            {team.map((t) => (
              <li key={t.id} className="py-2.5 flex items-center justify-between gap-3 text-[12.5px]">
                <div className="min-w-0">
                  <div className="font-bold text-[#0F172A]">{t.name}</div>
                  <div className="text-[#64748B] truncate">{t.email}</div>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#F3F6FA] text-[#334155]">{t.role}</span>
              </li>
            ))}
          </ul>
          <h4 className="text-[13px] font-bold mb-2">Keamanan</h4>
          <ul className="text-[12.5px] text-[#334155] space-y-1.5 mb-5 list-disc pl-5">
            <li>2FA wajib untuk Owner dan Admin.</li>
            <li>Sesi Shopee disimpan terenkripsi di gateway; OTP tidak pernah disimpan.</li>
          </ul>
          <p className="text-[11.5px] text-[#64748B]">Undang anggota dan atur peran akan aktif setelah login konsol tersambung.</p>
          <div className="mt-5 flex justify-end">
            <button onClick={() => setIsSettingsOpen(false)} className={primaryBtn}>
              Tutup
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ------------------------------------ komponen bantu ------------------------------------ */

function InvoiceTable({
  rows,
  appName,
  merchantName,
  onOpen,
  empty,
}: {
  rows: Invoice[];
  appName: (id: string) => string;
  merchantName: (id: string) => string;
  onOpen: (inv: Invoice) => void;
  empty: string;
}) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-left border-collapse min-w-[520px]">
        <thead>
          <tr className="border-b border-dashed border-[#E2E8F0] text-[12px] font-medium text-[#64748B]">
            <th className="pb-3 font-medium w-[34%]">Aplikasi</th>
            <th className="pb-3 font-medium w-[31%]">Tagihan</th>
            <th className="pb-3 font-medium w-[21%]">Dibuat</th>
            <th className="pb-3 font-medium text-right w-[14%]">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-dashed divide-[#E2E8F0]">
          {rows.length === 0 && (
            <tr>
              <td colSpan={4} className="py-6 text-center text-[12.5px] text-[#64748B]">
                {empty}
              </td>
            </tr>
          )}
          {rows.map((inv) => (
            <tr
              key={inv.id}
              tabIndex={0}
              onClick={() => onOpen(inv)}
              onKeyDown={(e) => e.key === "Enter" && onOpen(inv)}
              className="group hover:bg-[#F8FAFC] transition-colors cursor-pointer outline-none focus-visible:bg-[#F8FAFC]"
            >
              <td className="py-3.5 pr-2">
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-bold text-[#0F172A] leading-tight group-hover:text-[#2D3FE7] transition-colors">{appName(inv.appId)}</span>
                  <ModeTag mode={inv.mode} />
                </div>
                <div className="text-[11.5px] font-medium text-[#64748B] mt-0.5">{merchantName(inv.merchantId)}</div>
              </td>
              <td className="py-3.5 pr-2">
                <div className="text-[13px] font-bold text-[#0F172A] leading-tight tabular-nums">{rupiah(inv.amount)}</div>
                <div className="text-[11.5px] font-medium text-[#64748B] mt-0.5">{inv.orderId}</div>
              </td>
              <td className="py-3.5 pr-2">
                <div className="flex items-center gap-2 text-[12.5px] font-medium text-[#1E293B]">
                  <Calendar className="w-4 h-4 text-[#64748B] stroke-[1.8]" />
                  <span>{dateTime(inv.createdAt)}</span>
                </div>
              </td>
              <td className="py-3.5 text-right">
                <StatusPill status={inv.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="relative">
      <pre className="bg-[#0F172A] text-[#DCE2FF] rounded-[16px] p-4 pr-12 text-[11.5px] leading-relaxed overflow-x-auto font-mono whitespace-pre-wrap break-all">
        {code}
      </pre>
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
          } catch {
            setCopied(false);
          }
        }}
        aria-label="Salin"
        className="absolute top-3 right-3 w-8 h-8 rounded-[10px] bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
      >
        {copied ? <CheckCircle2 className="w-4 h-4 text-[#22C55E]" /> : <Copy className="w-4 h-4" />}
      </button>
    </div>
  );
}

function ConnectMerchantModal({
  onClose,
  onConnected,
  avatarFor,
  count,
}: {
  onClose: () => void;
  onConnected: (m: Merchant) => void;
  avatarFor: (n: number) => Merchant["avatarType"];
  count: number;
}) {
  const [step, setStep] = useState<"form" | "otp">("form");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [channel, setChannel] = useState<"WhatsApp" | "SMS">("WhatsApp");
  const [qris, setQris] = useState("");
  const [otp, setOtp] = useState("");
  const qrisOk = !qris.trim() || qris.trim().startsWith("000201");

  return (
    <Modal
      onClose={onClose}
      title={
        <div>
          <h3 className="text-[17px] font-extrabold text-[#0F172A]">Hubungkan Merchant</h3>
          <p className="text-[12.5px] font-medium text-[#64748B]">{step === "form" ? "Langkah 1 dari 2 · Akun Shopee Partner" : "Langkah 2 dari 2 · Kode OTP"}</p>
        </div>
      }
    >
      {step === "form" ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!name.trim() || !phone.trim() || !qrisOk) return;
            setStep("otp");
          }}
          className="space-y-3.5"
        >
          <div>
            <label htmlFor="cm-name" className={labelClass}>Nama toko</label>
            <input id="cm-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="cth. Kopi Senja Cihampelas" className={inputClass} />
          </div>
          <div className="grid grid-cols-[1fr_auto] gap-3">
            <div>
              <label htmlFor="cm-phone" className={labelClass}>Nomor HP Shopee Partner</label>
              <input id="cm-phone" required type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0812xxxxxxx" className={inputClass} />
            </div>
            <div>
              <label htmlFor="cm-channel" className={labelClass}>Kirim lewat</label>
              <select id="cm-channel" value={channel} onChange={(e) => setChannel(e.target.value as "WhatsApp" | "SMS")} className={`${inputClass} font-semibold`}>
                <option value="WhatsApp">WhatsApp</option>
                <option value="SMS">SMS</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="cm-qris" className={labelClass}>QRIS statis toko (bisa diatur nanti)</label>
            <textarea
              id="cm-qris"
              rows={3}
              value={qris}
              onChange={(e) => setQris(e.target.value)}
              placeholder="Tempel kode QRIS statis toko di sini (diawali 000201...)"
              className={`${inputClass} font-mono text-[11.5px]`}
            />
            {!qrisOk && <p className="mt-1 text-[11.5px] text-[#DC2626]">Kode QRIS statis selalu diawali 000201.</p>}
          </div>
          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button type="button" onClick={onClose} className={softBtn}>Batal</button>
            <button type="submit" className={primaryBtn} disabled={!name.trim() || !phone.trim() || !qrisOk}>Kirim Kode OTP</button>
          </div>
        </form>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (otp.length !== 6) return;
            onConnected({
              id: `mch_demo_${Date.now().toString(36)}`,
              name: name.trim(),
              handle: `@${name.trim().toLowerCase().replace(/[^a-z0-9]+/g, ".")}`,
              ownerName: organization.owner.name,
              email: organization.owner.email,
              phone: phone.trim(),
              storeId: String(22421000 + count * 7),
              avatarType: avatarFor(count),
              status: "connected",
              qrisSet: !!qris.trim(),
              segment: "Live",
              connectedAt: new Date().toISOString(),
            });
          }}
          className="space-y-3.5"
        >
          <p className="text-[12.5px] text-[#334155]">
            Kode 6 digit dikirim lewat {channel} ke <b>{phone}</b>.
          </p>
          <input
            id="cm-otp"
            autoFocus
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            aria-label="Kode OTP"
            className={`${inputClass} text-center text-[20px] tracking-[0.5em] font-extrabold`}
          />
          <p className="text-[11.5px] text-[#92400E] bg-[#FEF3C7] rounded-[12px] px-3 py-2">
            Mode demo: OTP tidak benar-benar dikirim. Masukkan 6 angka apa saja.
          </p>
          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button type="button" onClick={() => setStep("form")} className={softBtn}>Ganti nomor</button>
            <button type="submit" className={primaryBtn} disabled={otp.length !== 6}>Verifikasi & Hubungkan</button>
          </div>
        </form>
      )}
    </Modal>
  );
}

function TestInvoiceModal({
  apps,
  onClose,
  onCreate,
}: {
  apps: AppItem[];
  onClose: () => void;
  onCreate: (appId: string, amount: number) => void;
}) {
  const [appId, setAppId] = useState(apps[0]?.id ?? "");
  const [amount, setAmount] = useState("10000");
  const value = Number(amount);
  const valid = Number.isInteger(value) && value >= 1 && value <= 100_000_000 && !!appId;
  return (
    <Modal
      onClose={onClose}
      title={
        <div>
          <h3 className="text-[17px] font-extrabold text-[#0F172A]">Buat Tagihan Uji</h3>
          <p className="text-[12.5px] font-medium text-[#64748B]">Mode test: tidak ada uang sungguhan yang berpindah.</p>
        </div>
      }
    >
      {apps.length === 0 ? (
        <p className="text-[12.5px] text-[#64748B]">Belum ada aplikasi mode test. Buat dulu di menu API Key.</p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (valid) onCreate(appId, value);
          }}
          className="space-y-3.5"
        >
          <div>
            <label htmlFor="ti-app" className={labelClass}>Aplikasi</label>
            <select id="ti-app" value={appId} onChange={(e) => setAppId(e.target.value)} className={`${inputClass} font-semibold`}>
              {apps.map((a) => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="ti-amount" className={labelClass}>Nominal (Rp)</label>
            <input id="ti-amount" inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))} className={inputClass} />
            <p className="mt-1 text-[11.5px] text-[#64748B]">{valid ? rupiah(value) : "Nominal 1 sampai 100.000.000"}</p>
          </div>
          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button type="button" onClick={onClose} className={softBtn}>Batal</button>
            <button type="submit" className={primaryBtn} disabled={!valid}>Buat Tagihan</button>
          </div>
        </form>
      )}
    </Modal>
  );
}

function CreateAppModal({
  merchants,
  onClose,
  onCreate,
}: {
  merchants: Merchant[];
  onClose: () => void;
  onCreate: (name: string, merchantId: string, mode: Mode) => void;
}) {
  const [name, setName] = useState("");
  const [merchantId, setMerchantId] = useState(merchants[0]?.id ?? "");
  const [mode, setMode] = useState<Mode>("test");
  return (
    <Modal
      onClose={onClose}
      title={
        <div>
          <h3 className="text-[17px] font-extrabold text-[#0F172A]">Buat API Key</h3>
          <p className="text-[12.5px] font-medium text-[#64748B]">Satu aplikasi menagih lewat satu merchant.</p>
        </div>
      }
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (name.trim() && merchantId) onCreate(name.trim(), merchantId, mode);
        }}
        className="space-y-3.5"
      >
        <div>
          <label htmlFor="ca-name" className={labelClass}>Nama aplikasi</label>
          <input id="ca-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="cth. Booking Lapangan" className={inputClass} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="ca-merchant" className={labelClass}>Merchant</label>
            <select id="ca-merchant" value={merchantId} onChange={(e) => setMerchantId(e.target.value)} className={`${inputClass} font-semibold`}>
              {merchants.map((m) => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="ca-mode" className={labelClass}>Mode</label>
            <select id="ca-mode" value={mode} onChange={(e) => setMode(e.target.value as Mode)} className={`${inputClass} font-semibold`}>
              <option value="test">Test</option>
              <option value="live">Live</option>
            </select>
          </div>
        </div>
        <p className="text-[11.5px] text-[#64748B]">Mulai dengan mode test, lalu buat key live setelah alur bayarnya berjalan.</p>
        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button type="button" onClick={onClose} className={softBtn}>Batal</button>
          <button type="submit" className={primaryBtn} disabled={!name.trim() || !merchantId}>Buat Key</button>
        </div>
      </form>
    </Modal>
  );
}

