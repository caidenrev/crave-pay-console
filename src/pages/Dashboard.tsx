import { Link } from "react-router-dom";
import { HeaderActions } from "../components/dashboard/HeaderActions";
import { LeftColumn } from "../components/dashboard/LeftColumn";
import { DashboardModals } from "../components/dashboard/modals/DashboardModals";
import { RightColumn } from "../components/dashboard/RightColumn";
import { useDashboard } from "../components/dashboard/useDashboard";
import { AnalyticsView, ApiKeysView, MerchantsView, OverviewView, TransactionsView } from "../components/dashboard/views";

/*
 * Dashboard Crave Pay: tiga kolom (kiri 300px, tengah fleksibel, kanan 330px).
 * State & angka ada di useDashboard; tiap bagian di src/components/dashboard/.
 */
export default function Dashboard() {
  const d = useDashboard();
  const { activeNav } = d;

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
          <LeftColumn d={d} />

          <div className="flex flex-col gap-5 min-w-0">
            <HeaderActions d={d} />
            {activeNav === "Ringkasan" && <OverviewView d={d} />}
            {activeNav === "Transaksi" && <TransactionsView d={d} />}
            {activeNav === "API Key" && <ApiKeysView d={d} />}
            {activeNav === "Analitik" && <AnalyticsView d={d} />}
            {activeNav === "Merchant" && <MerchantsView d={d} />}
          </div>

          <RightColumn d={d} />
        </div>
      </div>

      <DashboardModals d={d} />
    </div>
  );
}
