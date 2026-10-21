import { useEffect } from "react";
import {
  BarChart3,
  Building2,
  CheckCircle2,
  FlaskConical,
  KeyRound,
  Palette,
  Receipt,
  Sparkles,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import type { NavTab } from "./constants";
import { primaryBtn, softBtn } from "./styles";
import type { DashboardState } from "./useDashboard";

interface GuideStep {
  tab: NavTab;
  icon: LucideIcon;
  title: (name: string) => string;
  body: string;
  points: string[];
}

/** Isi tur dashboard; tiap langkah membuka tab yang dijelaskan. */
export const GUIDE_STEPS: GuideStep[] = [
  {
    tab: "Ringkasan",
    icon: Sparkles,
    title: (name) => `Selamat datang di Crave Pay, ${name}!`,
    body: "Gateway QRIS nominal pas untuk toko dan aplikasimu: tagihan dibuat lewat API, pembayaran terdeteksi otomatis, uang langsung masuk ke ShopeePay tokomu. Tur singkat ini menunjukkan isi dashboard.",
    points: ["Sekitar 1 menit, bisa dilewati kapan saja", "Buka lagi lewat menu profil → Panduan dashboard"],
  },
  {
    tab: "Ringkasan",
    icon: BarChart3,
    title: () => "Ringkasan",
    body: "Gambaran cepat bisnismu: volume dan jumlah transaksi lunas, tingkat pembayaran, status tagihan, serta tagihan yang masih menunggu.",
    points: ["Tombol + di kiri atas = aksi cepat sesuai tab yang dibuka", "Tab Analitik berisi volume per aplikasi dan per merchant"],
  },
  {
    tab: "Merchant",
    icon: Building2,
    title: () => "Merchant",
    body: "Hubungkan toko ShopeePay lewat login Shopee Partner + OTP. Pembayaran pelanggan masuk langsung ke merchant ini.",
    points: [
      "Atur QRIS statis supaya tagihan bisa dibuat",
      "Kartu merchant menunjukkan apakah sudah siap menerima pembayaran",
      "Login ulang bila sesi Shopee habis (kamu juga dapat email)",
    ],
  },
  {
    tab: "API Key",
    icon: KeyRound,
    title: () => "API Key & aplikasi",
    body: "Buat satu aplikasi per proyek. Secret key dipakai di server untuk membuat tagihan; client key dipakai di browser untuk membuka popup bayar.",
    points: ["Secret key hanya tampil sekali, simpan di env server", "Atur URL webhook lalu pantau lewat menu ⋯ → Log webhook"],
  },
  {
    tab: "API Key",
    icon: FlaskConical,
    title: () => "Mode test (sandbox)",
    body: "Coba integrasi tanpa uang sungguhan: aplikasi mode test memakai QR palsu, dan pembayaran disimulasikan dari console atau API. Webhook tetap terkirim.",
    points: ["Tidak perlu merchant: pilih \"Sandbox\" saat membuat key", "Tombol Buat Tagihan Uji → Simulasikan lunas"],
  },
  {
    tab: "API Key",
    icon: Palette,
    title: () => "Tampilan checkout",
    body: "Sesuaikan popup dan halaman bayar QRIS: warna brand, tema terang/gelap, sudut, dan elemen yang tampil. Semua tagihan merchant langsung memakai tampilan baru.",
    points: ["Buka lewat kartu \"Tampilan Checkout\" di tab API Key", "Ada pratinjau ponsel & desktop sebelum menyimpan"],
  },
  {
    tab: "Transaksi",
    icon: Receipt,
    title: () => "Transaksi",
    body: "Semua tagihan dari semua aplikasi: cari order ID atau nominal, saring status, buka detailnya, dan unduh sebagai CSV.",
    points: ["Tagihan test bisa disimulasikan lunas dari detailnya", "Tombol CSV mengikuti filter & pencarian yang aktif"],
  },
  {
    tab: "Tim",
    icon: Users,
    title: () => "Tim",
    body: "Undang rekan kerja lewat email dan atur perannya: Owner, Admin, Developer, atau Viewer. Tiap organisasi punya merchant, key, dan tim sendiri.",
    points: ["Buat organisasi baru lewat menu profil", "Viewer hanya bisa melihat data"],
  },
];

/** Tur pengenalan dashboard untuk pengguna baru (bisa dibuka lagi dari menu profil). */
export function GuideTour({ d }: { d: DashboardState }) {
  const { guide } = d;
  const total = GUIDE_STEPS.length + 1; // + langkah "siap mulai"
  const last = guide.step >= GUIDE_STEPS.length;
  const step = GUIDE_STEPS[Math.min(guide.step, GUIDE_STEPS.length - 1)]!;

  // tiap langkah membuka tab yang dijelaskan
  useEffect(() => {
    if (guide.open && !last) d.setActiveNav(step.tab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [guide.open, guide.step]);

  useEffect(() => {
    if (!guide.open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") guide.close();
      if (e.key === "ArrowRight" && !last) guide.setStep(guide.step + 1);
      if (e.key === "ArrowLeft" && guide.step > 0) guide.setStep(guide.step - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [guide, last]);

  if (!guide.open) return null;
  const Icon = last ? CheckCircle2 : step.icon;

  return (
    <div className="fixed inset-0 z-[70] pointer-events-none">
      <div className="absolute inset-0 bg-[#0F172A]/25 pointer-events-auto" onClick={guide.close} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="guide-title"
        className="pointer-events-auto absolute left-1/2 -translate-x-1/2 bottom-4 sm:bottom-8 w-[calc(100%-2rem)] max-w-[480px] bg-white rounded-[24px] border border-[#E2E8F0] shadow-[0_24px_60px_rgba(15,23,42,0.25)] p-6 animate-fade-in"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        <div className="flex items-start justify-between gap-3">
          <span className="w-11 h-11 rounded-[14px] bg-[#EEF1FF] text-[#2D3FE7] flex items-center justify-center flex-shrink-0">
            <Icon className="w-5 h-5" />
          </span>
          <div className="flex items-center gap-2">
            <span className="text-[11.5px] font-bold text-[#94A3B8] tabular-nums">
              {Math.min(guide.step + 1, total)}/{total}
            </span>
            <button type="button" onClick={guide.close} aria-label="Tutup panduan" className="w-8 h-8 rounded-full bg-[#F3F6FA] hover:bg-[#E2E8F0] flex items-center justify-center text-[#475569] cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {last ? (
          <>
            <h2 id="guide-title" className="mt-4 text-[18px] font-extrabold text-[#0F172A]">
              Siap mulai
            </h2>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#475569]">
              Langkah paling cepat: buat aplikasi test lalu coba alur bayar dengan tagihan uji. Setelah yakin, hubungkan merchant ShopeePay dan buat key live.
            </p>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                className={softBtn}
                onClick={() => {
                  guide.close();
                  d.openCreateApp("test");
                }}
              >
                Buat aplikasi test
              </button>
              <button
                type="button"
                className={primaryBtn}
                onClick={() => {
                  guide.close();
                  d.setActiveNav("Merchant");
                  d.openConnect();
                }}
              >
                Hubungkan merchant
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 id="guide-title" className="mt-4 text-[18px] font-extrabold text-[#0F172A]">
              {step.title(d.displayName)}
            </h2>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#475569]">{step.body}</p>
            <ul className="mt-3 space-y-1.5">
              {step.points.map((p) => (
                <li key={p} className="flex items-start gap-2 text-[12.5px] text-[#334155]">
                  <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[#2D3FE7] flex-shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="mt-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {Array.from({ length: total }, (_, i) => (
              <span key={i} className={`h-1.5 rounded-full transition-all ${i === guide.step ? "w-5 bg-[#2D3FE7]" : "w-1.5 bg-[#CBD5E1]"}`} />
            ))}
          </div>
          <div className="flex items-center gap-2">
            {guide.step === 0 ? (
              <button type="button" onClick={guide.close} className={softBtn}>
                Lewati
              </button>
            ) : (
              <button type="button" onClick={() => guide.setStep(guide.step - 1)} className={softBtn}>
                Kembali
              </button>
            )}
            {last ? (
              <button type="button" onClick={guide.close} className={primaryBtn}>
                Selesai
              </button>
            ) : (
              <button type="button" onClick={() => guide.setStep(guide.step + 1)} className={primaryBtn}>
                {guide.step === 0 ? "Mulai tur" : "Lanjut"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
