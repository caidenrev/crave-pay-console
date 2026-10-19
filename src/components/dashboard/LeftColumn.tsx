import { Award, CalendarCheck, FileCheck2, FileText, Hourglass, Receipt, TrendingUp } from "lucide-react";
import { organization, pct } from "../../lib/data";
import { AssistantCard, ScoreCard } from "./cards";
import { SEGMENT_COLORS } from "./constants";
import { TopBar } from "./TopBar";
import type { DashboardState } from "./useDashboard";

const firstName = organization.owner.name.split(" ")[0]!;
const [BLUE, GREEN, NAVY] = SEGMENT_COLORS;

/** Ringkasan, Transaksi, API Key, Analitik: tingkat pembayaran + asisten transaksi. */
function OverviewLeft({ d }: { d: DashboardState }) {
  const { share7 } = d;
  return (
    <>
      <ScoreCard
        title="Tingkat Pembayaran"
        action={{ label: "Lihat transaksi", onClick: () => d.goTransactions("Semua") }}
        value={pct(share7.paid)}
        caption="tagihan lunas, 7 hari"
        parts={[
          { label: "Lunas", value: share7.paid, color: BLUE },
          { label: "Menunggu", value: share7.pending, color: GREEN },
          { label: "Kedaluwarsa", value: share7.expired, color: NAVY },
        ]}
        note={<>{share7.counts.expired} tagihan kedaluwarsa minggu ini. Tagihan yang tidak dibayar dalam 10 menit otomatis berakhir.</>}
      />

      <AssistantCard
        firstName={firstName}
        corner={{ title: "Buka dokumentasi", onClick: () => d.setActiveNav("API Key") }}
        heading="Mau cek apa hari ini?"
        actions={[
          { icon: FileText, label: "Buat Tagihan Uji", onClick: () => d.setIsTestInvoiceOpen(true) },
          {
            icon: Hourglass,
            multiline: true,
            label: (
              <>
                Tagihan
                <br />
                Menunggu ({d.pendingInvoices.length})
              </>
            ),
            onClick: () => d.goTransactions("Menunggu"),
          },
          {
            icon: CalendarCheck,
            multiline: true,
            label: (
              <>
                Laporan
                <br />
                Mingguan
              </>
            ),
            onClick: () => d.setActiveNav("Analitik"),
          },
          { icon: Award, label: "Kelola API Key", onClick: () => d.setActiveNav("API Key") },
        ]}
        reply={d.assistantReply}
        search={{
          id: "assistant-search",
          value: d.assistantInput,
          onChange: d.setAssistantInput,
          placeholder: "Cari order ID atau nominal...",
          ariaLabel: "Cari transaksi",
          submitTitle: "Cari",
          onSubmit: d.handleAssistantSubmit,
        }}
      />
    </>
  );
}

/** Tab Merchant: kesehatan koneksi + asisten merchant. */
function MerchantLeft({ d }: { d: DashboardState }) {
  const { needsLogin } = d;
  return (
    <>
      <ScoreCard
        title="Kesehatan Merchant"
        action={{ label: "Tampilkan merchant yang perlu login", onClick: () => d.setMerchantFilter("Perlu Login") }}
        value={
          <>
            {d.connectedLive.length}/{d.liveMerchants.length}
          </>
        }
        caption="merchant live terhubung"
        parts={d.merchantStatusShare.map((p, i) => ({ ...p, color: SEGMENT_COLORS[i]! }))}
        note={
          needsLogin.length
            ? `${needsLogin.map((m) => m.name).join(", ")} perlu login OTP ulang supaya pembayaran tetap terdeteksi.`
            : "Semua merchant terhubung. Sesi diperbarui otomatis oleh gateway."
        }
      />

      <AssistantCard
        firstName={firstName}
        corner={{ title: "Hubungkan merchant", onClick: () => d.setIsConnectOpen(true) }}
        heading="Perlu cek merchant?"
        actions={[
          { icon: FileText, label: "Hubungkan Merchant", onClick: () => d.setIsConnectOpen(true) },
          {
            icon: Receipt,
            multiline: true,
            label: (
              <>
                Perlu
                <br />
                Login ({needsLogin.length})
              </>
            ),
            onClick: () => d.setMerchantFilter("Perlu Login"),
          },
          {
            icon: FileCheck2,
            multiline: true,
            label: (
              <>
                Cek Semua
                <br />
                Koneksi
              </>
            ),
            onClick: d.checkAllConnections,
          },
          { icon: TrendingUp, label: "Merchant Teratas", onClick: d.showTopMerchant },
        ]}
        reply={d.merchantReply}
        search={{
          id: "merchant-assistant-search",
          value: d.merchantInput,
          onChange: d.setMerchantInput,
          placeholder: "Cari nama toko atau store ID....",
          ariaLabel: "Cari merchant",
          submitTitle: "Cari merchant",
          onSubmit: d.handleMerchantSubmit,
        }}
      />
    </>
  );
}

export function LeftColumn({ d }: { d: DashboardState }) {
  return (
    <div className="flex flex-col gap-5 relative">
      <TopBar d={d} />
      {d.merchantLayout ? <MerchantLeft d={d} /> : <OverviewLeft d={d} />}
    </div>
  );
}
