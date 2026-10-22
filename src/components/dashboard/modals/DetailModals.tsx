import React, { useState } from "react";
import { AppWindow, Clock, Globe, Hash, QrCode, Store, type LucideIcon } from "lucide-react";
import { MerchantIcon } from "../../brands";
import { errorText, type ConsoleOrg, type ConsoleUser } from "../../../lib/consoleApi";
import { dateTime, rupiah, type Invoice, type Merchant } from "../../../lib/data";
import { MERCHANT_STATUS_LABEL } from "../constants";
import { primaryBtn, softBlueBtn, softBtn } from "../styles";
import { CodeBlock, Modal, ModalHeading, ModeTag, StatusPill } from "../ui";

const rowBorder = " border-b border-dashed border-[#E2E8F0]";

/** Kotak abu dua kolom di bagian atas modal detail. */
function SummaryGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-2 gap-3 bg-[#F3F6FA] rounded-[16px] p-3.5 mb-4">{children}</div>;
}

function SummaryCell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <span className="text-[11px] font-medium text-[#64748B]">{label}</span>
      {children}
    </div>
  );
}

/** Baris info merchant: ikon + label di kiri, nilai di kanan. */
function InfoRow({ icon: Icon, label, valueClass, last, children }: { icon: LucideIcon; label: string; valueClass: string; last?: boolean; children: React.ReactNode }) {
  return (
    <div className={`flex items-center justify-between gap-3 py-1.5${last ? "" : rowBorder}`}>
      <span className="text-[#64748B] flex items-center gap-2">
        <Icon className="w-3.5 h-3.5" /> {label}
      </span>
      <span className={valueClass}>{children}</span>
    </div>
  );
}

/** Baris riwayat tagihan. */
function TimelineRow({ label, valueClass, last, children }: { label: string; valueClass: string; last?: boolean; children: React.ReactNode }) {
  return (
    <li className={`flex items-center justify-between py-1.5${last ? "" : rowBorder}`}>
      <span className="text-[#64748B]">{label}</span>
      <span className={valueClass}>{children}</span>
    </li>
  );
}

function ModalActions({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center justify-end gap-2.5 flex-wrap">{children}</div>;
}

export function MerchantDetailModal({
  merchant,
  volume,
  appNames,
  onClose,
  onRelogin,
  onSetQris,
}: {
  merchant: Merchant;
  volume: number;
  appNames: string[];
  onClose: () => void;
  onRelogin: () => void;
  /** Tidak diisi bila peran pengguna tidak boleh mengelola merchant. */
  onSetQris?: () => void;
}) {
  const strong = "font-semibold text-[#0F172A]";
  return (
    <Modal
      onClose={onClose}
      title={
        <div className="flex items-center gap-3">
          <MerchantIcon provider={merchant.provider} size={44} />
          <div className="min-w-0">
            <h3 className="text-[17px] font-extrabold text-[#0F172A]">{merchant.name}</h3>
            <p className="text-[12.5px] font-medium text-[#64748B] truncate">
              {merchant.handle} • Store {merchant.storeId}
            </p>
          </div>
        </div>
      }
    >
      <SummaryGrid>
        <SummaryCell label="Volume 30 hari">
          <div className="text-[14.5px] font-extrabold text-[#0F172A] mt-0.5">{rupiah(volume)}</div>
        </SummaryCell>
        <SummaryCell label="Koneksi Shopee">
          <div className={`text-[14.5px] font-extrabold mt-0.5 ${merchant.status === "connected" ? "text-[#22C55E]" : merchant.status === "logged_out" ? "text-[#64748B]" : "text-[#D97706]"}`}>
            {MERCHANT_STATUS_LABEL[merchant.status]}
          </div>
        </SummaryCell>
      </SummaryGrid>

      <div className="space-y-2.5 text-[12.5px] text-[#334155] mb-5">
        <InfoRow icon={Hash} label="ID merchant Shopee" valueClass={`${strong} font-mono text-[12px]`}>
          {merchant.shopeeMerchantId || "-"}
        </InfoRow>
        <InfoRow icon={Store} label="Store ID" valueClass={`${strong} font-mono text-[12px]`}>
          {merchant.storeId || "-"}
        </InfoRow>
        <InfoRow icon={Globe} label="ID gateway" valueClass="font-mono text-[11.5px] text-[#2D3FE7] truncate">
          {merchant.id}
        </InfoRow>
        <InfoRow icon={AppWindow} label="Aplikasi" valueClass={`${strong} truncate`}>
          {appNames.length ? appNames.join(", ") : "Belum ada"}
        </InfoRow>
        <InfoRow icon={QrCode} label="QRIS statis" valueClass={strong}>
          {merchant.qrisSet ? "Sudah diatur" : "Belum diatur"}
        </InfoRow>
        <InfoRow icon={Clock} label="Sesi diperbarui" valueClass={strong} last>
          {dateTime(merchant.connectedAt)}
        </InfoRow>
      </div>

      <ModalActions>
        {merchant.status !== "connected" && (
          <button onClick={onRelogin} className={softBlueBtn}>
            {merchant.status === "logged_out" ? "Login (OTP)" : "Login Ulang (OTP)"}
          </button>
        )}
        {onSetQris && (
          <button onClick={onSetQris} className={softBlueBtn}>
            {merchant.qrisSet ? "Ganti QRIS statis" : "Atur QRIS statis"}
          </button>
        )}
        <button onClick={onClose} className={primaryBtn}>
          Selesai
        </button>
      </ModalActions>
    </Modal>
  );
}

export function InvoiceDetailModal({
  invoice,
  appName,
  merchantName,
  onClose,
  onSimulate,
}: {
  invoice: Invoice;
  appName: string;
  merchantName: string;
  onClose: () => void;
  /** Hanya untuk tagihan mode test: simulasikan lunas / kedaluwarsa lewat gateway. */
  onSimulate: (status: "paid" | "expired") => Promise<unknown>;
}) {
  const [busy, setBusy] = useState<"paid" | "expired" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const simulate = async (status: "paid" | "expired") => {
    setBusy(status);
    setError(null);
    try {
      await onSimulate(status);
    } catch (err) {
      setError(errorText(err));
    } finally {
      setBusy(null);
    }
  };
  const endedAt = invoice.paidAt ? dateTime(invoice.paidAt) : dateTime(new Date(Date.parse(invoice.createdAt) + 10 * 60_000).toISOString());
  return (
    <Modal
      onClose={onClose}
      title={
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-[17px] font-extrabold text-[#0F172A]">{invoice.orderId}</h3>
            <ModeTag mode={invoice.mode} />
          </div>
          <p className="text-[12.5px] font-medium text-[#64748B]">
            {appName} • {merchantName}
          </p>
        </div>
      }
    >
      <SummaryGrid>
        <SummaryCell label="Nominal">
          <div className="text-[14.5px] font-extrabold text-[#0F172A] mt-0.5">{rupiah(invoice.amount)}</div>
        </SummaryCell>
        <SummaryCell label="Status">
          <div className="mt-1">
            <StatusPill status={invoice.status} />
          </div>
        </SummaryCell>
      </SummaryGrid>
      <ol className="space-y-2.5 text-[12.5px] mb-5">
        <TimelineRow label="Tagihan dibuat" valueClass="font-semibold">
          {dateTime(invoice.createdAt)}
        </TimelineRow>
        <TimelineRow label={invoice.status === "paid" ? "Dibayar" : "Berakhir"} valueClass="font-semibold">
          {endedAt}
        </TimelineRow>
        <TimelineRow label="ID transaksi Shopee" valueClass="font-mono text-[11.5px]">
          {invoice.transactionId ?? "-"}
        </TimelineRow>
        <TimelineRow label="ID tagihan" valueClass="font-mono text-[11.5px]" last>
          {invoice.id}
        </TimelineRow>
      </ol>
      {error && <p className="mb-3 text-[12px] text-[#B91C1C] bg-[#FEF2F2] rounded-[12px] px-3 py-2">{error}</p>}
      <ModalActions>
        {invoice.mode === "test" && invoice.status === "pending" && (
          <>
            <button onClick={() => void simulate("expired")} disabled={!!busy} className={softBtn}>
              {busy === "expired" ? "Memproses…" : "Simulasikan Kedaluwarsa"}
            </button>
            <button onClick={() => void simulate("paid")} disabled={!!busy} className={softBlueBtn}>
              {busy === "paid" ? "Memproses…" : "Simulasikan Bayar"}
            </button>
          </>
        )}
        <button onClick={onClose} className={primaryBtn}>
          Selesai
        </button>
      </ModalActions>
    </Modal>
  );
}

function KeyLabel({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="mb-1.5">
      <div className="text-[12.5px] font-bold text-[#0F172A]">{title}</div>
      <div className="text-[11.5px] text-[#64748B]">{hint}</div>
    </div>
  );
}

export function RevealKeyModal({
  appName,
  apiKey,
  clientKey,
  rolled,
  onClose,
}: {
  appName: string;
  apiKey: string;
  clientKey: string;
  rolled?: boolean;
  onClose: () => void;
}) {
  return (
    <Modal
      onClose={onClose}
      title={
        <ModalHeading
          title={rolled ? <>Secret key baru untuk {appName}</> : <>API key untuk {appName}</>}
          subtitle={rolled ? "Key lama sudah dicabut. Ganti env server dengan key ini." : "Salin secret key sekarang. Key ini tidak akan ditampilkan lagi."}
        />
      }
    >
      <KeyLabel title="Secret key (server)" hint="Simpan di env server. Jangan taruh di aplikasi frontend atau repo." />
      <CodeBlock code={apiKey} />
      <div className="mt-4">
        <KeyLabel title="Client key (browser)" hint="Untuk popup checkout. Aman ditaruh di halaman web; selalu bisa dilihat lagi di tab API Key." />
        <CodeBlock code={clientKey} />
      </div>
      <div className="mt-5 flex justify-end">
        <button onClick={onClose} className={primaryBtn}>
          Sudah saya simpan
        </button>
      </div>
    </Modal>
  );
}

/** Secret webhook baru: dipakai server untuk memverifikasi header X-CravePay-Signature. */
export function WebhookSecretModal({ appName, secret, onClose }: { appName: string; secret: string; onClose: () => void }) {
  return (
    <Modal onClose={onClose} title={<ModalHeading title={<>Secret webhook {appName}</>} subtitle="Salin sekarang. Secret ini tidak akan ditampilkan lagi." />}>
      <KeyLabel title="Webhook secret" hint="Simpan di env server, lalu verifikasi HMAC header X-CravePay-Signature di setiap webhook." />
      <CodeBlock code={secret} />
      <div className="mt-5 flex justify-end">
        <button onClick={onClose} className={primaryBtn}>
          Sudah saya simpan
        </button>
      </div>
    </Modal>
  );
}

/** Penanda fitur kelola yang backend-nya belum tersedia. */
export function ComingSoonModal({ feature, onClose }: { feature: string; onClose: () => void }) {
  return (
    <Modal onClose={onClose} title={<ModalHeading title="Segera hadir" subtitle={feature} />}>
      <p className="text-[12.5px] text-[#334155] leading-relaxed">
        Dashboard sudah memakai data asli dari gateway, tapi aksi ini belum bisa dijalankan dari console. Sementara itu, perubahan dilakukan oleh admin
        Crave Pay.
      </p>
      <div className="mt-5 flex justify-end">
        <button onClick={onClose} className={primaryBtn}>
          Mengerti
        </button>
      </div>
    </Modal>
  );
}

export function SettingsModal({ org, user, onClose }: { org: ConsoleOrg; user: ConsoleUser; onClose: () => void }) {
  return (
    <Modal wide onClose={onClose} title={<ModalHeading title="Pengaturan organisasi" subtitle={org.name} />}>
      <h4 className="text-[13px] font-bold mb-2">Akunmu</h4>
      <ul className="divide-y divide-dashed divide-[#E2E8F0] mb-5">
        <li className="py-2.5 flex items-center justify-between gap-3 text-[12.5px]">
          <div className="min-w-0">
            <div className="font-bold text-[#0F172A] truncate">{user.email}</div>
            <div className="text-[#64748B] font-mono text-[11px] truncate">{org.id}</div>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#F3F6FA] text-[#334155] capitalize">{org.role}</span>
        </li>
      </ul>
      <h4 className="text-[13px] font-bold mb-2">Keamanan</h4>
      <ul className="text-[12.5px] text-[#334155] space-y-1.5 mb-5 list-disc pl-5">
        <li>Akun console dibuat lewat undangan; password diatur sendiri oleh pemilik akun.</li>
        <li>Sesi Shopee disimpan terenkripsi di gateway; OTP tidak pernah disimpan.</li>
        <li>Secret key aplikasi hanya disimpan sebagai hash.</li>
      </ul>
      <p className="text-[11.5px] text-[#64748B]">Daftar anggota, undang anggota, dan atur peran segera hadir.</p>
      <div className="mt-5 flex justify-end">
        <button onClick={onClose} className={primaryBtn}>
          Tutup
        </button>
      </div>
    </Modal>
  );
}
