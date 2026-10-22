import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  BookOpen,
  Building2,
  ChevronRight,
  Code2,
  CreditCard,
  ExternalLink,
  KeyRound,
  LifeBuoy,
  LogOut,
  Mail,
  ShieldCheck,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import { useAuth } from "../../../auth/AuthProvider";
import { rememberOrg } from "../../../lib/consoleApi";
import { GATEWAY_URL } from "../../../lib/gateway";
import { supabase, authErrorText } from "../../../lib/supabase";
import { UserAvatar } from "../../avatars";
import { ROLE_INFO, type NavTab } from "../constants";
import { inputClass, labelClass, primaryBtn, softBlueBtn, softBtn } from "../styles";
import { CopyButton } from "../ui";
import type { DashboardState } from "../useDashboard";

export type SettingsSection = "akun" | "organisasi" | "pembayaran" | "developer" | "notifikasi" | "keamanan" | "bantuan";

const SECTIONS: { id: SettingsSection; label: string; icon: LucideIcon }[] = [
  { id: "akun", label: "Akun", icon: User },
  { id: "organisasi", label: "Organisasi", icon: Building2 },
  { id: "pembayaran", label: "Pembayaran", icon: CreditCard },
  { id: "developer", label: "Developer", icon: Code2 },
  { id: "notifikasi", label: "Notifikasi", icon: Bell },
  { id: "keamanan", label: "Keamanan", icon: ShieldCheck },
  { id: "bantuan", label: "Bantuan", icon: LifeBuoy },
];

const MIN_PASSWORD = 8;
const SUPPORT_EMAIL = "support@craveservices.my.id";

/* ------------------------------------------------------------------ bagian kecil */

function SectionTitle({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="mb-5">
      <h3 className="text-[16px] font-extrabold text-[#0F172A]">{title}</h3>
      <p className="text-[12.5px] text-[#64748B] mt-0.5">{desc}</p>
    </div>
  );
}

function Group({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      {title && <h4 className="text-[12px] font-bold text-[#334155] mb-2">{title}</h4>}
      <div className="rounded-[16px] border border-[#E2E8F0] divide-y divide-[#F1F5F9]">{children}</div>
    </div>
  );
}

function Row({ label, hint, children }: { label: React.ReactNode; hint?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="px-4 py-3 flex items-center justify-between gap-3 text-[12.5px]">
      <div className="min-w-0">
        <div className="font-semibold text-[#0F172A]">{label}</div>
        {hint && <div className="text-[11.5px] text-[#64748B] mt-0.5">{hint}</div>}
      </div>
      {children && <div className="flex items-center gap-2 flex-shrink-0">{children}</div>}
    </div>
  );
}

/** Baris yang bisa diklik untuk pindah ke tempat lain (tab dashboard, halaman, dokumentasi). */
function LinkRow({ icon: Icon, label, hint, onClick, external }: { icon: LucideIcon; label: string; hint?: string; onClick: () => void; external?: boolean }) {
  return (
    <button type="button" onClick={onClick} className="w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer first:rounded-t-[16px] last:rounded-b-[16px]">
      <span className="w-8 h-8 rounded-[10px] bg-[#EEF1FF] text-[#2D3FE7] flex items-center justify-center flex-shrink-0">
        <Icon className="w-4 h-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[12.5px] font-semibold text-[#0F172A]">{label}</span>
        {hint && <span className="block text-[11.5px] text-[#64748B] mt-0.5">{hint}</span>}
      </span>
      {external ? <ExternalLink className="w-4 h-4 text-[#94A3B8]" /> : <ChevronRight className="w-4 h-4 text-[#94A3B8]" />}
    </button>
  );
}

function Stat({ value, label }: { value: React.ReactNode; label: string }) {
  return (
    <div className="rounded-[14px] bg-[#F3F6FA] px-3.5 py-3">
      <div className="text-[18px] font-extrabold text-[#0F172A] leading-none">{value}</div>
      <div className="text-[11px] text-[#64748B] mt-1">{label}</div>
    </div>
  );
}

const Pill = ({ children }: { children: React.ReactNode }) => (
  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#F3F6FA] text-[#334155] whitespace-nowrap">{children}</span>
);

/* ------------------------------------------------------------------ isi tiap bagian */

function AccountSection({ d }: { d: DashboardState }) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const email = user?.email ?? d.user.email;
  const name = (user?.user_metadata?.full_name as string | undefined) || email.split("@")[0]!;
  const [pw, setPw] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    if (pw.length < MIN_PASSWORD) return setMsg({ ok: false, text: `Password minimal ${MIN_PASSWORD} karakter.` });
    if (pw !== confirm) return setMsg({ ok: false, text: "Konfirmasi password tidak sama." });
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: pw });
    setBusy(false);
    if (error) return setMsg({ ok: false, text: authErrorText(error) });
    setPw("");
    setConfirm("");
    setMsg({ ok: true, text: "Password berhasil diganti." });
  };

  const signOutEverywhere = async () => {
    if (!supabase) return;
    await supabase.auth.signOut({ scope: "global" });
    navigate("/masuk", { replace: true });
  };

  return (
    <>
      <SectionTitle title="Akun" desc="Profil login dan password akunmu." />
      <div className="flex items-center gap-3.5 rounded-[16px] bg-[#F3F6FA] p-4 mb-5">
        <UserAvatar seed={d.user.id} size={48} />
        <div className="min-w-0 flex-1">
          <div className="text-[14px] font-bold text-[#0F172A] truncate">{name}</div>
          <div className="text-[12px] text-[#64748B] truncate">{email}</div>
        </div>
        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white text-[#334155]">{ROLE_INFO[d.org.role].label}</span>
      </div>

      <Group title="Ganti password">
        <form onSubmit={changePassword} className="p-4 space-y-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <label>
              <span className={labelClass}>Password baru</span>
              <input type="password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} className={inputClass} placeholder={`Minimal ${MIN_PASSWORD} karakter`} />
            </label>
            <label>
              <span className={labelClass}>Ulangi password</span>
              <input type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className={inputClass} />
            </label>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className={`text-[11.5px] font-medium ${msg ? (msg.ok ? "text-[#16A34A]" : "text-[#DC2626]") : "text-[#94A3B8]"}`}>
              {msg?.text ?? "Lupa password lama? Cukup ganti di sini selama masih login."}
            </span>
            <button type="submit" disabled={busy || !pw} className={primaryBtn}>
              {busy ? "Menyimpan…" : "Simpan"}
            </button>
          </div>
        </form>
      </Group>

      <Group title="Sesi login">
        <Row label="Keluar dari perangkat ini" hint="Kembali ke halaman masuk.">
          <button
            type="button"
            className={softBtn}
            onClick={async () => {
              await signOut();
              navigate("/masuk", { replace: true });
            }}
          >
            Keluar
          </button>
        </Row>
        <Row label="Keluar dari semua perangkat" hint="Pakai ini kalau kamu pernah login di komputer orang lain.">
          <button type="button" onClick={signOutEverywhere} className="px-4 py-2 rounded-[12px] bg-[#FEF2F2] text-[#DC2626] text-[12.5px] font-bold hover:bg-[#FEE2E2] transition-colors cursor-pointer inline-flex items-center gap-1.5">
            <LogOut className="w-3.5 h-3.5" /> Semua
          </button>
        </Row>
      </Group>
    </>
  );
}

function OrgSection({ d, go, onClose }: { d: DashboardState; go: (tab: NavTab) => void; onClose: () => void }) {
  const members = d.team.members;
  return (
    <>
      <SectionTitle title="Organisasi" desc="Organisasi menampung merchant, aplikasi, dan anggota tim." />
      <Group>
        <Row label="Nama organisasi" hint={d.org.name} />
        <Row label="ID organisasi" hint={<span className="font-mono">{d.org.id}</span>}>
          <CopyButton value={d.org.id} label="Salin ID organisasi" />
        </Row>
        <Row label="Peranmu" hint={ROLE_INFO[d.org.role].hint}>
          <Pill>{ROLE_INFO[d.org.role].label}</Pill>
        </Row>
      </Group>

      <div className="grid grid-cols-3 gap-2.5 mb-5">
        <Stat value={d.merchants.length} label="Merchant" />
        <Stat value={d.apps.length} label="Aplikasi" />
        <Stat value={members ? members.length : "–"} label="Anggota" />
      </div>

      {d.orgs.length > 1 && (
        <Group title="Pindah organisasi">
          {d.orgs.map((o) => {
            const active = o.id === d.org.id;
            return (
              <Row key={o.id} label={o.name} hint={<span className="capitalize">{o.role}</span>}>
                {active ? (
                  <Pill>Aktif</Pill>
                ) : (
                  <button
                    type="button"
                    className={softBlueBtn}
                    onClick={() => {
                      rememberOrg(o.id);
                      window.location.reload();
                    }}
                  >
                    Buka
                  </button>
                )}
              </Row>
            );
          })}
        </Group>
      )}

      <Group>
        <LinkRow icon={User} label="Kelola tim" hint="Undang anggota, ganti peran, atau keluarkan anggota." onClick={() => go("Tim")} />
        <LinkRow
          icon={Building2}
          label="Buat organisasi baru"
          hint="Pisahkan usaha atau klien yang berbeda; kamu jadi owner-nya."
          onClick={() => {
            onClose();
            d.setIsCreateOrgOpen(true);
          }}
        />
      </Group>
    </>
  );
}

function PaymentSection({ d, go }: { d: DashboardState; go: (tab: NavTab) => void }) {
  const navigate = useNavigate();
  const loggedOut = d.merchants.filter((m) => m.status === "logged_out").length;
  return (
    <>
      <SectionTitle title="Pembayaran" desc="Kesiapan merchant dan tampilan halaman bayar untuk pelangganmu." />
      <div className="grid grid-cols-3 gap-2.5 mb-5">
        <Stat value={d.readyMerchants.length} label="Siap terima bayar" />
        <Stat value={d.needsLogin.length} label="Perlu login" />
        <Stat value={loggedOut} label="Terputus" />
      </div>
      <Group>
        <LinkRow icon={CreditCard} label="Tampilan checkout" hint="Warna aksen, tema terang/gelap, sudut kartu, dan tombol unduh QR." onClick={() => navigate("/dashboard/checkout")} />
        <LinkRow icon={Building2} label="Kelola merchant" hint="Hubungkan ShopeePay, atur QRIS statis, login ulang, atau logout." onClick={() => go("Merchant")} />
      </Group>
      <Group title="Mode test">
        <Row
          label="Coba tanpa uang sungguhan"
          hint="Buat aplikasi mode test untuk mendapat key pgk_test_…. Tagihannya bisa disimulasikan lunas atau kedaluwarsa dan tetap mengirim webhook."
        />
      </Group>
    </>
  );
}

function DeveloperSection({ d, go }: { d: DashboardState; go: (tab: NavTab) => void }) {
  const navigate = useNavigate();
  const apiBase = `${GATEWAY_URL}/api/v2`;
  const live = d.apps.filter((a) => a.mode === "live");
  const noWebhook = live.filter((a) => !a.webhookUrl).length;
  return (
    <>
      <SectionTitle title="Developer" desc="Alamat API, kunci, dan webhook untuk integrasi aplikasimu." />
      <Group>
        <Row label="Base URL API" hint={<span className="font-mono break-all">{apiBase}</span>}>
          <CopyButton value={apiBase} label="Salin base URL" />
        </Row>
        <Row label="Aplikasi" hint={`${live.length} live · ${d.apps.length - live.length} test`} />
        <Row
          label="Webhook"
          hint={noWebhook ? `${noWebhook} aplikasi live belum punya URL webhook.` : "Semua aplikasi live sudah punya URL webhook."}
        />
        <Row label="Tanda tangan webhook" hint={<span className="font-mono">X-CravePay-Signature: t=…,v1=HMAC-SHA256</span>} />
      </Group>
      <Group>
        <LinkRow icon={KeyRound} label="Kelola API key & webhook" hint="Buat aplikasi, ganti key, atur URL webhook, lihat log." onClick={() => go("API Key")} />
        <LinkRow icon={BookOpen} label="Mulai cepat" hint="Tagihan pertama dalam 5 menit." onClick={() => navigate("/dokumentasi/mulai-cepat")} external />
        <LinkRow icon={Code2} label="Referensi API & kode error" onClick={() => navigate("/dokumentasi/referensi-api")} external />
      </Group>
    </>
  );
}

function NotificationSection({ d }: { d: DashboardState }) {
  const notifyRole = d.org.role === "owner" || d.org.role === "admin";
  return (
    <>
      <SectionTitle title="Notifikasi" desc="Email dan pemberitahuan yang dikirim Crave Pay secara otomatis." />
      <Group title="Email">
        <Row label="Merchant terputus dari Shopee" hint="Dikirim ke owner & admin saat sesi merchant habis, supaya cepat login ulang.">
          <Pill>{notifyRole ? "Kamu menerima" : "Owner & admin"}</Pill>
        </Row>
        <Row label="Undangan tim" hint="Dikirim ke orang yang kamu undang, berisi tautan buat password." />
        <Row label="Reset password" hint="Dikirim saat kamu memakai “Lupa password” di halaman masuk." />
      </Group>
      <Group title="Di dashboard">
        <Row label="Pemberitahuan" hint="Merchant yang perlu login ulang, tagihan yang menunggu, dan aplikasi live tanpa webhook.">
          <Pill>{d.notifications.length} aktif</Pill>
        </Row>
      </Group>
      <p className="text-[11.5px] text-[#94A3B8] flex items-center gap-1.5">
        <Mail className="w-3.5 h-3.5" /> Email dikirim dari domain craveservices.my.id. Cek folder spam bila tidak masuk.
      </p>
    </>
  );
}

function SecuritySection({ d }: { d: DashboardState }) {
  return (
    <>
      <SectionTitle title="Keamanan" desc="Cara Crave Pay menjaga akun, merchant, dan kunci API." />
      <Group>
        <Row label="Akun hanya lewat undangan" hint="Tidak ada pendaftaran terbuka; password diatur sendiri oleh pemilik akun." />
        <Row label="Sesi Shopee terenkripsi" hint="Disimpan terenkripsi di gateway. Password dan OTP Shopee tidak pernah disimpan." />
        <Row label="Secret key disimpan sebagai hash" hint="Key hanya ditampilkan sekali saat dibuat. Ganti segera bila bocor." />
        <Row label="Webhook bertanda tangan" hint="Verifikasi header X-CravePay-Signature dengan webhook secret sebelum memproses event." />
        <Row label="Akses sesuai peran" hint={`Peranmu ${ROLE_INFO[d.org.role].label}: ${ROLE_INFO[d.org.role].hint.toLowerCase()}.`} />
      </Group>
    </>
  );
}

function HelpSection({ d, onClose }: { d: DashboardState; onClose: () => void }) {
  const navigate = useNavigate();
  return (
    <>
      <SectionTitle title="Bantuan" desc="Panduan, dokumentasi, dan kontak tim Crave Pay." />
      <Group>
        <LinkRow
          icon={LifeBuoy}
          label="Panduan dashboard"
          hint="Tur singkat fitur-fitur utama console."
          onClick={() => {
            onClose();
            d.guide.start();
          }}
        />
        <LinkRow icon={BookOpen} label="Dokumentasi" hint="Konsep, integrasi, dan referensi API." onClick={() => navigate("/dokumentasi")} external />
        <LinkRow icon={BookOpen} label="Pertanyaan umum" onClick={() => navigate("/dokumentasi/pertanyaan-umum")} external />
        <LinkRow icon={Mail} label="Hubungi kami" hint={SUPPORT_EMAIL} onClick={() => (window.location.href = `mailto:${SUPPORT_EMAIL}`)} external />
      </Group>
    </>
  );
}

/* ------------------------------------------------------------------ modal */

/** Pengaturan console: akun, organisasi, pembayaran, developer, notifikasi, keamanan, bantuan. */
export function SettingsModal({ d, onClose, initial = "akun" }: { d: DashboardState; onClose: () => void; initial?: SettingsSection }) {
  const [section, setSection] = useState<SettingsSection>(initial);
  const go = (tab: NavTab) => {
    onClose();
    d.setActiveNav(tab);
  };

  const body = {
    akun: <AccountSection d={d} />,
    organisasi: <OrgSection d={d} go={go} onClose={onClose} />,
    pembayaran: <PaymentSection d={d} go={go} />,
    developer: <DeveloperSection d={d} go={go} />,
    notifikasi: <NotificationSection d={d} />,
    keamanan: <SecuritySection d={d} />,
    bantuan: <HelpSection d={d} onClose={onClose} />,
  }[section];

  return (
    <div className="fixed inset-0 z-50 bg-[#0F172A]/40 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4" role="dialog" aria-modal="true" aria-label="Pengaturan">
      <div className="bg-white rounded-[24px] w-full max-w-[860px] h-[min(640px,92vh)] card-shadow border border-[#E2E8F0] animate-fade-in flex flex-col md:flex-row overflow-hidden">
        {/* menu */}
        <nav className="md:w-[210px] flex-shrink-0 border-b md:border-b-0 md:border-r border-[#F1F5F9] bg-[#FAFBFD] p-3 md:p-4">
          <div className="flex items-center justify-between md:block mb-2 md:mb-4 px-1">
            <div>
              <div className="text-[15px] font-extrabold text-[#0F172A]">Pengaturan</div>
              <div className="text-[11.5px] text-[#64748B] truncate max-w-[170px]">{d.org.name}</div>
            </div>
            <button onClick={onClose} aria-label="Tutup" className="md:hidden w-8 h-8 rounded-full bg-[#F3F6FA] flex items-center justify-center text-[#475569] cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex md:flex-col gap-1 overflow-x-auto -mx-1 px-1 pb-1 md:pb-0">
            {SECTIONS.map((s) => {
              const active = s.id === section;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSection(s.id)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-[10px] text-[12.5px] whitespace-nowrap transition-colors cursor-pointer ${
                    active ? "bg-[#EEF1FF] text-[#2D3FE7] font-bold" : "text-[#475569] font-semibold hover:bg-[#F3F6FA]"
                  }`}
                >
                  <s.icon className="w-4 h-4 flex-shrink-0" />
                  {s.label}
                </button>
              );
            })}
          </div>
        </nav>

        {/* isi */}
        <div className="flex-1 min-w-0 flex flex-col">
          <div className="hidden md:flex justify-end px-5 pt-4">
            <button onClick={onClose} aria-label="Tutup" className="w-8 h-8 rounded-full bg-[#F3F6FA] hover:bg-[#E2E8F0] flex items-center justify-center text-[#475569] cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 sm:px-7 pb-6 pt-4 md:pt-0">{body}</div>
        </div>
      </div>
    </div>
  );
}
