import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertCircle, Building2 } from "lucide-react";
import { FullPageSpinner } from "../auth/AuthLayout";
import { useAuth } from "../auth/AuthProvider";
import { HeaderActions } from "../components/dashboard/HeaderActions";
import { LeftColumn } from "../components/dashboard/LeftColumn";
import { DashboardModals } from "../components/dashboard/modals/DashboardModals";
import { GuideTour } from "../components/dashboard/GuideTour";
import { RightColumn } from "../components/dashboard/RightColumn";
import { TeamView } from "../components/dashboard/TeamView";
import { useDashboard } from "../components/dashboard/useDashboard";
import { AnalyticsView, ApiKeysView, MerchantsView, OverviewView, TransactionsView } from "../components/dashboard/views";
import { createOrg, errorText, loadConsole, rememberOrg, type ConsoleData, type ConsoleLoad } from "../lib/consoleApi";

/*
 * Dashboard Crave Pay: tiga kolom (kiri 300px, tengah fleksibel, kanan 330px).
 * Data asli dimuat dari gateway (lib/consoleApi); state & angka ada di
 * useDashboard; tiap bagian di src/components/dashboard/.
 */
export default function Dashboard() {
  const [load, setLoad] = useState<ConsoleLoad | null>(null);
  const reload = useCallback(() => {
    setLoad(null);
    void loadConsole().then(setLoad);
  }, []);
  useEffect(reload, [reload]);

  if (!load) return <FullPageSpinner label="Memuat data dashboard…" />;
  if (load.status === "error") return <StateScreen tone="error" title="Dashboard gagal dimuat" body={load.message} onRetry={reload} />;
  if (load.status === "no_org")
    return (
      <StateScreen
        tone="info"
        title="Akun belum tergabung organisasi"
        body={`${load.user.email} sudah masuk, tapi belum menjadi anggota organisasi mana pun. Buat organisasi sendiri, atau minta pemilik organisasi mengundangmu.`}
      >
        <NewOrgForm onCreated={reload} />
      </StateScreen>
    );
  return <DashboardView data={load.data} />;
}

function DashboardView({ data }: { data: ConsoleData }) {
  const d = useDashboard(data);
  const { activeNav } = d;

  return (
    <div
      className="min-h-screen bg-[#F3F6FA] text-[#0F172A] antialiased selection:bg-[#2D3FE7] selection:text-white py-5 px-4 sm:px-6 lg:px-8 flex flex-col items-center"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <div className="w-full max-w-[1340px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr_330px] gap-5 items-start">
          <LeftColumn d={d} />

          <div className="flex flex-col gap-5 min-w-0">
            <HeaderActions d={d} />
            {activeNav === "Ringkasan" && <OverviewView d={d} />}
            {activeNav === "Transaksi" && <TransactionsView d={d} />}
            {activeNav === "API Key" && <ApiKeysView d={d} />}
            {activeNav === "Analitik" && <AnalyticsView d={d} />}
            {activeNav === "Merchant" && <MerchantsView d={d} />}
            {activeNav === "Tim" && <TeamView d={d} />}
          </div>

          <RightColumn d={d} />
        </div>
      </div>

      <DashboardModals d={d} />
      <GuideTour d={d} />
    </div>
  );
}

/** Layar status (gagal memuat / belum punya organisasi) bergaya dashboard. */
/** Formulir singkat membuat organisasi pertama. */
function NewOrgForm({ onCreated }: { onCreated: () => void }) {
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const valid = name.trim().length >= 2;
  return (
    <form
      className="mt-5 text-left space-y-2"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!valid) return;
        setBusy(true);
        setError(null);
        try {
          const res = await createOrg(name.trim());
          rememberOrg(res.org.id);
          onCreated();
        } catch (err) {
          setError(errorText(err));
          setBusy(false);
        }
      }}
    >
      <label htmlFor="new-org" className="block text-[12px] font-bold text-[#334155]">
        Nama organisasi / usaha
      </label>
      <input
        id="new-org"
        value={name}
        maxLength={80}
        onChange={(e) => setName(e.target.value)}
        placeholder="cth. Toko Budi"
        className="w-full rounded-[12px] bg-[#F3F6FA] px-3.5 py-2.5 text-[13px] font-medium text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2D3FE7]"
      />
      {error && <p className="text-[12px] text-[#B91C1C]">{error}</p>}
      <button
        type="submit"
        disabled={!valid || busy}
        className="w-full py-2.5 rounded-[12px] bg-[#2D3FE7] hover:bg-[#1E2FD6] text-white text-[13px] font-bold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {busy ? "Membuat…" : "Buat organisasi"}
      </button>
    </form>
  );
}

function StateScreen({
  tone,
  title,
  body,
  onRetry,
  children,
}: {
  tone: "error" | "info";
  title: string;
  body: string;
  onRetry?: () => void;
  children?: React.ReactNode;
}) {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const Icon = tone === "error" ? AlertCircle : Building2;
  return (
    <div className="min-h-screen bg-[#F3F6FA] flex items-center justify-center px-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <div className="w-full max-w-[440px] bg-white rounded-[24px] card-shadow border border-[#E2E8F0] p-7 text-center">
        <span className={`mx-auto w-12 h-12 rounded-full flex items-center justify-center ${tone === "error" ? "bg-[#FEF2F2] text-[#DC2626]" : "bg-[#DCE2FF] text-[#2D3FE7]"}`}>
          <Icon className="w-6 h-6" />
        </span>
        <h1 className="text-[18px] font-extrabold text-[#0F172A] mt-4">{title}</h1>
        <p className="text-[13px] text-[#64748B] leading-relaxed mt-1.5">{body}</p>
        {children}
        <div className="mt-6 flex flex-col gap-2">
          {onRetry && (
            <button onClick={onRetry} className="w-full py-2.5 rounded-[12px] bg-[#2D3FE7] hover:bg-[#1E2FD6] text-white text-[13px] font-bold cursor-pointer">
              Coba lagi
            </button>
          )}
          <button
            onClick={async () => {
              await signOut();
              navigate("/masuk", { replace: true });
            }}
            className="w-full py-2.5 rounded-[12px] bg-[#F3F6FA] hover:bg-[#E2E8F0] text-[#475569] text-[13px] font-bold cursor-pointer"
          >
            Keluar
          </button>
        </div>
      </div>
    </div>
  );
}
