import { AppWindow, CheckCircle2, LogOut, QrCode, RefreshCw, Trash2, XCircle, type LucideIcon } from "lucide-react";
import { MerchantIcon } from "../brands";
import { dateTime, type AppItem, type Merchant } from "../../lib/data";
import type { MerchantAction } from "./constants";
import { MerchantStatusPill } from "./ui";

/** Satu baris syarat siap-bayar: centang hijau atau silang kuning. */
function Check({ ok, icon: Icon, label, value }: { ok: boolean; icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 py-1.5 text-[12px]">
      <span className="flex items-center gap-2 text-[#64748B]">
        <Icon className="w-3.5 h-3.5" /> {label}
      </span>
      <span className={`flex items-center gap-1.5 font-bold ${ok ? "text-[#16A34A]" : "text-[#D97706]"}`}>
        {ok ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
        {value}
      </span>
    </div>
  );
}

const actionBtn =
  "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] text-[11.5px] font-bold transition-colors cursor-pointer disabled:opacity-50";

function MerchantCard({
  merchant: m,
  apps,
  canManage,
  onOpen,
  onRelogin,
  onQris,
  onAction,
}: {
  merchant: Merchant;
  apps: AppItem[];
  canManage: boolean;
  onOpen: () => void;
  onRelogin: () => void;
  onQris: () => void;
  onAction: (kind: MerchantAction) => void;
}) {
  const connected = m.status === "connected";
  const loggedOut = m.status === "logged_out";
  const ready = connected && m.qrisSet;
  return (
    <div className="rounded-[18px] border border-[#E2E8F0] p-4 flex flex-col gap-3">
      <button onClick={onOpen} className="flex items-center gap-3 text-left cursor-pointer group min-w-0">
        <MerchantIcon provider={m.provider} size={40} />
        <div className="min-w-0 flex-1">
          <div className="text-[13.5px] font-bold text-[#0F172A] group-hover:text-[#2D3FE7] transition-colors truncate">{m.name}</div>
          <div className="text-[11.5px] font-medium text-[#64748B] truncate">
            {m.handle || "ID Shopee -"} · Store {m.storeId || "-"}
          </div>
        </div>
        <MerchantStatusPill status={m.status} />
      </button>

      <div className="rounded-[12px] bg-[#F8FAFC] px-3 py-1">
        <Check ok={connected} icon={RefreshCw} label="Sesi Shopee" value={connected ? "Aktif" : loggedOut ? "Sudah logout" : "Sesi habis"} />
        <Check ok={m.qrisSet} icon={QrCode} label="QRIS statis" value={m.qrisSet ? "Sudah diatur" : "Belum diatur"} />
        <Check ok={apps.length > 0} icon={AppWindow} label="Aplikasi" value={apps.length ? `${apps.length} aplikasi` : "Belum ada"} />
      </div>

      <p className={`text-[11.5px] font-medium ${ready ? "text-[#16A34A]" : loggedOut ? "text-[#64748B]" : "text-[#92400E]"}`}>
        {ready
          ? "Siap menerima pembayaran."
          : loggedOut
            ? "Merchant sengaja di-logout. Login lewat OTP untuk menerima tagihan lagi."
            : !connected
              ? "Sesi Shopee habis. Tagihan baru ditolak sampai merchant login ulang lewat OTP."
              : "Atur QRIS statis supaya tagihan bisa dibuat."}
        <span className="text-[#94A3B8]"> · diperbarui {dateTime(m.connectedAt)}</span>
      </p>

      {canManage && (
        <div className="flex flex-wrap gap-2 mt-auto">
          {!connected && (
            <button onClick={onRelogin} className={`${actionBtn} bg-[#2D3FE7] text-white hover:bg-[#1E2FD6]`}>
              <RefreshCw className="w-3.5 h-3.5" /> {loggedOut ? "Login" : "Login ulang"}
            </button>
          )}
          <button onClick={onQris} className={`${actionBtn} bg-[#DCE2FF] text-[#2D3FE7] hover:bg-[#C7D2FE]`}>
            <QrCode className="w-3.5 h-3.5" /> {m.qrisSet ? "Ganti QRIS" : "Atur QRIS"}
          </button>
          {connected && (
            <button onClick={() => onAction("disconnect")} className={`${actionBtn} bg-[#F3F6FA] text-[#475569] hover:bg-[#E2E8F0]`}>
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          )}
          <button onClick={() => onAction("release")} className={`${actionBtn} bg-[#FEF2F2] text-[#DC2626] hover:bg-[#FEE2E2]`}>
            <Trash2 className="w-3.5 h-3.5" /> Hapus
          </button>
        </div>
      )}
    </div>
  );
}

/** Kartu kelola per merchant: status siap-bayar dan aksi (login ulang, QRIS, logout, hapus). */
export function MerchantManageGrid({
  merchants,
  appsOf,
  canManage,
  onOpen,
  onRelogin,
  onQris,
  onAction,
}: {
  merchants: Merchant[];
  appsOf: (merchantId: string) => AppItem[];
  canManage: boolean;
  onOpen: (m: Merchant) => void;
  onRelogin: () => void;
  onQris: (m: Merchant) => void;
  onAction: (kind: MerchantAction, m: Merchant) => void;
}) {
  if (merchants.length === 0) {
    return <p className="text-[12.5px] text-[#64748B] text-center py-8">Tidak ada merchant yang cocok.</p>;
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {merchants.map((m) => (
        <MerchantCard
          key={m.id}
          merchant={m}
          apps={appsOf(m.id)}
          canManage={canManage}
          onOpen={() => onOpen(m)}
          onRelogin={onRelogin}
          onQris={() => onQris(m)}
          onAction={(kind) => onAction(kind, m)}
        />
      ))}
    </div>
  );
}
