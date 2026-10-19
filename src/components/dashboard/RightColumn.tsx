import { Contact } from "lucide-react";
import { ClientOnboardingIllustration, ClientRetentionDonutChart, ProgressDonutChart, PromoIllustration } from "../art";
import { pct, rupiah, rupiahShort } from "../../lib/data";
import { DonutCard, KpiCard, KpiLink, LegendItem, PromoCard } from "./cards";
import { SEGMENT_COLORS, SEGMENT_OUTER } from "./constants";
import { ProfileMenu } from "./ProfileMenu";
import type { DashboardState } from "./useDashboard";

const [BLUE, GREEN, NAVY] = SEGMENT_COLORS;

function OverviewRight({ d }: { d: DashboardState }) {
  const { share30, needsLogin } = d;
  const legend = [
    { label: "Lunas", value: share30.paid, color: BLUE },
    { label: "Menunggu", value: share30.pending, color: GREEN },
    { label: "Kedaluwarsa", value: share30.expired, color: NAVY },
  ];
  return (
    <>
      <KpiCard label="Merchant Aktif" icon={Contact} value={<>{d.connectedLive.length} Merchant</>} gap={false}>
        <span className="text-[#64748B] font-medium">{needsLogin.length ? `${needsLogin.length} perlu login ulang` : "Semua terhubung"}</span>
        <KpiLink onClick={() => d.setActiveNav("Merchant")}>Kelola</KpiLink>
      </KpiCard>

      <DonutCard
        title="Status Tagihan"
        action={{ label: "Lihat tagihan", onClick: () => d.goTransactions("Semua") }}
        chart={
          <ProgressDonutChart
            centerValue={pct(share30.paid)}
            centerLabel="Lunas, 30 hari"
            segments={legend.map((l, i) => ({ share: l.value, color: l.color, outer: SEGMENT_OUTER[i]! }))}
          />
        }
      >
        {legend.map((l) => (
          <LegendItem key={l.label} color={l.color} label={l.label} value={pct(l.value)} />
        ))}
      </DonutCard>

      <PromoCard
        lines={["Sambungkan aplikasimu", "dalam 10 menit"]}
        cta="Lihat Panduan"
        onClick={() => d.setActiveNav("API Key")}
        illustration={<PromoIllustration />}
      />
    </>
  );
}

function MerchantRight({ d }: { d: DashboardState }) {
  const top3 = d.appShare.slice(0, 3);
  return (
    <>
      <KpiCard label="Tagihan Menunggu" icon={Contact} value={rupiah(d.pendingTotal)} gap={false}>
        <span className="text-[#64748B] font-medium">{d.pendingInvoices.length} tagihan aktif</span>
        <KpiLink onClick={() => d.goTransactions("Menunggu")}>Lihat</KpiLink>
      </KpiCard>

      <DonutCard
        title="Porsi per Aplikasi"
        action={{ label: "Buka analitik", onClick: () => d.setActiveNav("Analitik") }}
        chart={
          <ClientRetentionDonutChart
            centerValue={rupiahShort(d.vol30)}
            centerLabel="Volume 30 hari"
            segments={top3.map((r, i) => ({ share: r.share, color: SEGMENT_COLORS[i]!, outer: SEGMENT_OUTER[i]! }))}
          />
        }
      >
        {top3.map((r, i) => (
          <LegendItem key={r.app.id} color={SEGMENT_COLORS[i]!} label={r.app.name} value={pct(r.share)} truncate />
        ))}
      </DonutCard>

      <PromoCard
        lines={["Tambah toko ShopeePay", "lewat OTP"]}
        cta="Hubungkan Merchant"
        onClick={() => d.setIsConnectOpen(true)}
        illustration={<ClientOnboardingIllustration />}
      />
    </>
  );
}

export function RightColumn({ d }: { d: DashboardState }) {
  return (
    <div className="flex flex-col gap-5">
      <ProfileMenu d={d} />
      {d.merchantLayout ? <MerchantRight d={d} /> : <OverviewRight d={d} />}
    </div>
  );
}
