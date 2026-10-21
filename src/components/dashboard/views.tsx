import { Link } from "react-router-dom";
import { Briefcase, Building2, ChevronRight, Download, FlaskConical, Info, KeyRound, Palette, QrCode, Wallet } from "lucide-react";
import { rupiah, rupiahShort, type Invoice } from "../../lib/data";
import { BarsCard, KpiCard } from "./cards";
import { primaryBtn, softBtn, panelClass } from "./styles";
import { MerchantManageGrid } from "./MerchantManage";
import { AppShareTable, AppsTable, InvoiceTable } from "./tables";
import { CodeBlock, Delta, FilterTabs, SearchPill } from "./ui";
import type { DashboardState } from "./useDashboard";

type ViewProps = { d: DashboardState };

const API_SAMPLE = `curl -X POST https://crave-payment-services-57oz.vercel.app/api/v2/invoices \\
  -H "Authorization: Bearer $CRAVEPAY_SECRET_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"order_id":"INV-001","amount":25000,"expires_in_minutes":10}'`;

const TEST_SAMPLE = `# tagihan dari aplikasi test (secret key pgk_test_…) memakai QR palsu
curl -X POST https://crave-payment-services-57oz.vercel.app/api/v2/invoices/$INVOICE_ID/simulate \\
  -H "Authorization: Bearer $CRAVEPAY_TEST_SECRET_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"status":"paid"}'   # atau "expired"`;

const codeClass = "font-mono bg-[#F3F6FA] px-1.5 py-0.5 rounded";

const STATUS_CSV: Record<Invoice["status"], string> = { paid: "Lunas", pending: "Menunggu", expired: "Kedaluwarsa" };

/** Unduh tagihan (sesuai filter) sebagai CSV yang bisa dibuka di Excel / Google Sheets. */
function downloadInvoicesCsv(rows: Invoice[], appName: (id: string) => string, merchantName: (id: string) => string) {
  const cell = (v: string | number | null | undefined) => {
    const s = v == null ? "" : String(v);
    return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const head = ["order_id", "id_tagihan", "aplikasi", "merchant", "nominal", "status", "mode", "dibuat", "dibayar", "id_transaksi_shopee"];
  const lines = rows.map((i) =>
    [i.orderId, i.id, appName(i.appId), merchantName(i.merchantId), i.amount, STATUS_CSV[i.status], i.mode, i.createdAt, i.paidAt, i.transactionId]
      .map(cell)
      .join(","),
  );
  // BOM supaya Excel membaca UTF-8 dengan benar
  const blob = new Blob(["\uFEFF" + [head.join(","), ...lines].join("\r\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `transaksi-crave-pay-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ------------------------------------ Ringkasan ------------------------------------ */

export function OverviewView({ d }: ViewProps) {
  const up = d.txThisWeek >= d.txLastWeek;
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <KpiCard label="Volume Lunas (7 hari)" icon={Wallet} value={rupiah(d.volThisWeek)}>
          <span className="text-[#64748B] font-medium truncate">Minggu lalu: {rupiah(d.volLastWeek)}</span>
          <Delta current={d.volThisWeek} previous={d.volLastWeek} />
        </KpiCard>

        <KpiCard label="Transaksi Lunas (7 hari)" icon={Briefcase} value={<>{d.txThisWeek} Transaksi</>}>
          <span className="text-[#64748B] font-medium">Minggu lalu: {d.txLastWeek}</span>
          <span className={`${up ? "text-[#22C55E]" : "text-[#EF4444]"} font-bold flex items-center gap-1`}>
            {up ? "+" : "-"}
            {Math.abs(d.txThisWeek - d.txLastWeek)} <span className="text-[10px]">{up ? "▲" : "▼"}</span>
          </span>
        </KpiCard>
      </div>

      <BarsCard
        title="Volume Mingguan"
        action={{ label: "Buka analitik", onClick: () => d.setActiveNav("Analitik") }}
        bars={d.weeks}
        selectedId={d.selectedWeekId}
        onSelect={d.setSelectedWeekId}
      />

      <div className={panelClass}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <h2 className="text-[16px] font-bold text-[#0F172A]">Transaksi Terbaru</h2>
          <FilterTabs tabs={d.invoiceTabs} value={d.invoiceFilter} onChange={d.setInvoiceFilter} />
        </div>
        <InvoiceTable
          rows={d.recentInvoices}
          appName={d.appName}
          merchantName={d.merchantName}
          onOpen={d.setSelectedInvoice}
          empty="Tidak ada tagihan dengan status ini."
        />
        <div className="mt-3 text-right">
          <button onClick={() => d.goTransactions(d.invoiceFilter)} className="text-[12.5px] font-bold text-[#2D3FE7] hover:underline cursor-pointer">
            Lihat semua transaksi
          </button>
        </div>
      </div>
    </>
  );
}

/* ------------------------------------ Transaksi ------------------------------------ */

export function TransactionsView({ d }: ViewProps) {
  const { page, pageCount } = d;
  return (
    <div className={panelClass}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 flex-wrap">
          <h2 className="text-[16px] font-bold text-[#0F172A]">Semua Transaksi</h2>
          <SearchPill
            id="tx-search"
            className="flex"
            inputWidth="w-[170px]"
            value={d.txSearch}
            onChange={d.changeTxSearch}
            placeholder="Order ID, nominal, aplikasi..."
            ariaLabel="Cari transaksi"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <FilterTabs tabs={d.invoiceTabs} value={d.invoiceFilter} onChange={d.changeTxFilter} />
          <button
            type="button"
            onClick={() => downloadInvoicesCsv(d.filteredInvoices, d.appName, d.merchantName)}
            disabled={d.filteredInvoices.length === 0}
            title="Unduh transaksi sesuai filter & pencarian"
            className={`${softBtn} inline-flex items-center gap-1.5 !py-1.5 disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <Download className="w-3.5 h-3.5" /> CSV
          </button>
        </div>
      </div>
      <InvoiceTable
        rows={d.pageInvoices}
        appName={d.appName}
        merchantName={d.merchantName}
        onOpen={d.setSelectedInvoice}
        empty="Tidak ada transaksi yang cocok. Coba ubah kata kunci atau filter."
      />
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#64748B]">
        <span>
          {d.filteredInvoices.length} transaksi · halaman {page + 1} dari {pageCount}
        </span>
        <div className="flex gap-2">
          <button className={softBtn} disabled={page === 0} onClick={() => d.setTxPage(page - 1)}>
            Sebelumnya
          </button>
          <button className={softBtn} disabled={page >= pageCount - 1} onClick={() => d.setTxPage(page + 1)}>
            Berikutnya
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------ API Key ------------------------------------ */

export function ApiKeysView({ d }: ViewProps) {
  return (
    <>
      <div className={panelClass}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <h2 className="text-[16px] font-bold text-[#0F172A]">Aplikasi & API Key</h2>
          <button className={`${primaryBtn} inline-flex items-center gap-2`} onClick={() => d.openCreateApp()}>
            <KeyRound className="w-4 h-4" /> Buat API key
          </button>
        </div>
        <AppsTable
          apps={d.apps}
          merchantName={d.merchantName}
          actions={{
            onEdit: (app) => d.appAction(() => d.setEditingApp(app), "Edit aplikasi"),
            onRollSecret: (app) => d.appAction(() => d.setPendingKeyAction({ kind: "rollSecret", app }), "Ganti secret key"),
            onRollClient: (app) => d.appAction(() => d.setPendingKeyAction({ kind: "rollClient", app }), "Ganti client key"),
            onDelete: (app) => d.appAction(() => d.setPendingKeyAction({ kind: "delete", app }), "Hapus aplikasi"),
            onWebhookLog: (app) => d.appAction(() => d.setWebhookLogApp(app), "Lihat log webhook"),
          }}
        />
        <p className="mt-4 text-[11.5px] text-[#64748B] flex items-start gap-2">
          <Info className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" /> Secret key hanya tampil sekali saat dibuat dan dipakai di server; gateway menyimpan hash-nya saja. Client key boleh dipakai di browser untuk popup checkout.
        </p>
      </div>

      <div className={`${panelClass} flex flex-wrap items-center justify-between gap-4`}>
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-11 h-11 rounded-[14px] bg-[#DCE2FF] flex items-center justify-center text-[#2D3FE7] flex-shrink-0">
            <Palette className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h2 className="text-[16px] font-bold text-[#0F172A]">Tampilan Checkout</h2>
            <p className="text-[12.5px] text-[#64748B]">Atur warna, logo, dan gaya popup QRIS untuk tiap merchant.</p>
          </div>
        </div>
        <Link to="/dashboard/checkout" className={`${primaryBtn} inline-flex items-center gap-2`}>
          Atur tampilan <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      <div className={panelClass}>
        <h2 className="text-[16px] font-bold text-[#0F172A] mb-1">Mulai dalam 3 langkah</h2>
        <p className="text-[12.5px] text-[#64748B] mb-4">Panggil dari server aplikasimu, jangan dari browser.</p>
        <ol className="space-y-3 text-[12.5px] text-[#334155] mb-4 list-decimal pl-5">
          <li>
            Simpan secret key di env server: <code className={codeClass}>CRAVEPAY_SECRET_KEY</code>
          </li>
          <li>
            Buat tagihan, tampilkan QR dari <code className={codeClass}>qris_string</code>
          </li>
          <li>
            Cek status tiap 3 detik sampai <code className={codeClass}>paid</code> atau <code className={codeClass}>expired</code>
          </li>
        </ol>
        <CodeBlock code={API_SAMPLE} />
      </div>

      <div className={panelClass}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-1">
          <h2 className="text-[16px] font-bold text-[#0F172A] flex items-center gap-2">
            <FlaskConical className="w-4 h-4 text-[#D97706]" /> Uji tanpa uang sungguhan
          </h2>
          <div className="flex gap-2">
            {d.testApps.length === 0 ? (
              <button className={softBtn} onClick={() => d.openCreateApp("test")}>
                Buat aplikasi test
              </button>
            ) : (
              <button className={softBtn} onClick={d.openTestInvoice}>
                Buat tagihan uji
              </button>
            )}
          </div>
        </div>
        <p className="text-[12.5px] text-[#64748B] mb-4">
          Aplikasi <strong className="text-[#0F172A]">mode test</strong> memakai key <code className={codeClass}>pgk_test_…</code>. QR-nya palsu (tidak bisa dibayar),
          status tidak dicek ke Shopee, dan pembayaran disimulasikan dari console atau API. Webhook tetap terkirim dengan{" "}
          <code className={codeClass}>"mode": "test"</code>, jadi alur integrasimu bisa diuji dari awal sampai akhir.
        </p>
        <CodeBlock code={TEST_SAMPLE} />
      </div>
    </>
  );
}

/* ------------------------------------ Analitik ------------------------------------ */

export function AnalyticsView({ d }: ViewProps) {
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <KpiCard label="Volume Lunas (30 hari)" icon={Wallet} value={rupiah(d.vol30)}>
          <span className="text-[#64748B] font-medium truncate">30 hari sebelumnya: {rupiahShort(d.volPrev30)}</span>
          <Delta current={d.vol30} previous={d.volPrev30} />
        </KpiCard>
        <KpiCard label="Rata-rata per Transaksi" icon={Briefcase} value={rupiah(d.vol30 / Math.max(d.paid30Count, 1))} gap={false}>
          <span className="text-[#64748B] font-medium">{d.paid30Count} transaksi lunas, 30 hari</span>
        </KpiCard>
      </div>

      <BarsCard title="Volume Mingguan" bars={d.weeks} selectedId={d.selectedWeekId} onSelect={d.setSelectedWeekId} />

      <div className={panelClass}>
        <h2 className="text-[16px] font-bold text-[#0F172A] mb-4">Per Aplikasi (30 hari, live)</h2>
        <AppShareTable rows={d.appShare} />
      </div>
    </>
  );
}

/* ------------------------------------ Merchant ------------------------------------ */

export function MerchantsView({ d }: ViewProps) {
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <KpiCard label="Siap Terima Pembayaran" icon={QrCode} value={<>{d.readyMerchants.length}/{d.merchants.length} Merchant</>} gap={false}>
          <span className="text-[#64748B] font-medium">Sesi aktif + QRIS statis</span>
          {d.readyMerchants.length < d.merchants.length && (
            <button onClick={() => d.setMerchantFilter("Tanpa QRIS")} className="text-[#D97706] font-bold cursor-pointer hover:underline">
              Perlu dicek
            </button>
          )}
        </KpiCard>

        <KpiCard label="Merchant Terhubung" icon={Building2} value={<>{d.connectedCount} Merchant</>} gap={false}>
          <span className="text-[#64748B] font-medium">{d.needsLogin.length ? `${d.needsLogin.length} perlu login ulang` : "Semua sesi aktif"}</span>
          {d.needsLogin.length > 0 && (
            <button onClick={() => d.setMerchantFilter("Perlu Login")} className="text-[#D97706] font-bold cursor-pointer hover:underline">
              Lihat
            </button>
          )}
        </KpiCard>
      </div>

      <div className={panelClass}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <h2 className="text-[16px] font-bold text-[#0F172A]">Kelola Merchant</h2>
            <SearchPill
              id="merchant-search"
              className="hidden sm:flex"
              inputWidth="w-[110px]"
              value={d.merchantSearch}
              onChange={d.setMerchantSearch}
              placeholder="Cari merchant..."
              ariaLabel="Cari merchant"
            />
          </div>
          <FilterTabs tabs={d.merchantTabs} value={d.merchantFilter} onChange={d.setMerchantFilter} />
        </div>
        <MerchantManageGrid
          merchants={d.filteredMerchants}
          appsOf={d.appsOf}
          canManage={d.canManageMerchants}
          onOpen={d.setSelectedMerchant}
          onRelogin={d.openConnect}
          onQris={d.openStaticQris}
          onAction={d.merchantAction}
        />
      </div>
    </>
  );
}
