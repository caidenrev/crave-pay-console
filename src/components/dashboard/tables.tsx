import React, { useEffect, useState } from "react";
import { Calendar, Eye, EyeOff, Lock, MoreHorizontal, Pencil, RefreshCw, Trash2, Webhook } from "lucide-react";
import { MerchantIcon } from "../brands";
import { dateTime, pct, rupiah, rupiahShort, timeAgo, type AppItem, type Invoice, type Merchant } from "../../lib/data";
import { CopyButton, MerchantStatusPill, ModeTag, StatusPill } from "./ui";

/** Kepala tabel bergaris putus. Tiap kolom: [label, kelas tambahan]. */
function TableHead({ cols }: { cols: [string, string?][] }) {
  return (
    <thead>
      <tr className="border-b border-dashed border-[#E2E8F0] text-[12px] font-medium text-[#64748B]">
        {cols.map(([label, extra]) => (
          <th key={label} className={`pb-3 font-medium${extra ? ` ${extra}` : ""}`}>
            {label}
          </th>
        ))}
      </tr>
    </thead>
  );
}

/** Pembungkus tabel yang bisa digulir mendatar di layar sempit. */
function TableShell({ minWidth, cols, children }: { minWidth: string; cols: [string, string?][]; children: React.ReactNode }) {
  return (
    <div className="w-full overflow-x-auto">
      <table className={`w-full text-left border-collapse ${minWidth}`}>
        <TableHead cols={cols} />
        <tbody className="divide-y divide-dashed divide-[#E2E8F0]">{children}</tbody>
      </table>
    </div>
  );
}

function EmptyRow({ children }: { children: React.ReactNode }) {
  return (
    <tr>
      <td colSpan={4} className="py-6 text-center text-[12.5px] text-[#64748B]">
        {children}
      </td>
    </tr>
  );
}

/** Baris tabel yang bisa diklik / Enter untuk membuka detail. */
function ClickableRow({ onOpen, children }: { onOpen: () => void; children: React.ReactNode }) {
  return (
    <tr
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => e.key === "Enter" && onOpen()}
      className="group hover:bg-[#F8FAFC] transition-colors cursor-pointer outline-none focus-visible:bg-[#F8FAFC]"
    >
      {children}
    </tr>
  );
}

export function InvoiceTable({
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
    <TableShell
      minWidth="min-w-[520px]"
      cols={[
        ["Aplikasi", "w-[34%]"],
        ["Tagihan", "w-[31%]"],
        ["Dibuat", "w-[21%]"],
        ["Status", "text-right w-[14%]"],
      ]}
    >
      {rows.length === 0 && <EmptyRow>{empty}</EmptyRow>}
      {rows.map((inv) => (
        <ClickableRow key={inv.id} onOpen={() => onOpen(inv)}>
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
        </ClickableRow>
      ))}
    </TableShell>
  );
}

export function MerchantTable({
  rows,
  apps,
  volumeOf,
  onOpen,
}: {
  rows: Merchant[];
  apps: AppItem[];
  volumeOf: (id: string) => number;
  onOpen: (m: Merchant) => void;
}) {
  return (
    <TableShell
      minWidth="min-w-[520px]"
      cols={[
        ["Merchant", "w-[32%]"],
        ["Toko & Aplikasi", "w-[31%]"],
        ["Volume 30 hari", "w-[21%]"],
        ["Status", "text-right w-[16%]"],
      ]}
    >
      {rows.length === 0 && <EmptyRow>Tidak ada merchant yang cocok.</EmptyRow>}
      {rows.map((m) => (
        <ClickableRow key={m.id} onOpen={() => onOpen(m)}>
          <td className="py-3.5 pr-2">
            <div className="flex items-center gap-2.5">
              <MerchantIcon provider={m.provider} />
              <div>
                <div className="text-[13px] font-bold text-[#0F172A] group-hover:text-[#2D3FE7] transition-colors leading-tight">{m.name}</div>
                <div className="text-[11.5px] font-medium text-[#64748B] mt-0.5">{m.handle}</div>
              </div>
            </div>
          </td>
          <td className="py-3.5 pr-2">
            <div className="text-[13px] font-bold text-[#0F172A] leading-tight">Store {m.storeId}</div>
            <div className="text-[11.5px] font-medium text-[#64748B] mt-0.5">
              {apps
                .filter((a) => a.merchantId === m.id)
                .map((a) => a.name)
                .join(", ") || "Belum ada aplikasi"}
            </div>
          </td>
          <td className="py-3.5 pr-2">
            <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#1E293B]">
              <Calendar className="w-4 h-4 text-[#64748B] stroke-[1.8]" />
              <span>{rupiahShort(volumeOf(m.id))}</span>
            </div>
          </td>
          <td className="py-3.5 text-right">
            <MerchantStatusPill status={m.status} />
          </td>
        </ClickableRow>
      ))}
    </TableShell>
  );
}

/** `pgk_pub_K7-0KSR4…` → `pgk_pub_••••NChA` (awalan dikenali, sisanya disamarkan). */
const maskKey = (value: string) => {
  const prefix = value.match(/^pgk_(pub_)?(live_|test_)?/)?.[0] ?? "";
  return `${prefix}••••${value.slice(-4)}`;
};

/** Secret key selalu tersamar; client key bisa diintip & disalin. */
function AppKeys({ app }: { app: AppItem }) {
  const [showClient, setShowClient] = useState(false);
  // gateway hanya menyimpan hash secret key, jadi bisa jadi tidak ada potongan apa pun
  const secretShown = app.keyPreview ? maskKey(app.keyPreview) : "pgk_••••••••";
  if (!app.clientKey) {
    return (
      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5" title="Secret key tidak bisa ditampilkan lagi. Ganti key kalau hilang.">
          <span className="w-[46px] text-[10.5px] font-bold text-[#64748B] uppercase">Secret</span>
          <Lock className="w-3 h-3 text-[#94A3B8]" />
          <span className="font-mono text-[12px] text-[#334155]">{secretShown}</span>
        </div>
        <div className="flex items-center gap-1.5" title="Client key dibuat otomatis saat aplikasi membuat tagihan berikutnya.">
          <span className="w-[46px] text-[10.5px] font-bold text-[#64748B] uppercase">Client</span>
          <span className="text-[11.5px] text-[#94A3B8]">dibuat saat tagihan berikutnya</span>
        </div>
      </div>
    );
  }
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-1.5" title="Secret key tidak bisa ditampilkan lagi. Ganti key kalau hilang.">
        <span className="w-[46px] text-[10.5px] font-bold text-[#64748B] uppercase">Secret</span>
        <Lock className="w-3 h-3 text-[#94A3B8]" />
        <span className="font-mono text-[12px] text-[#334155]">{secretShown}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="w-[46px] text-[10.5px] font-bold text-[#64748B] uppercase">Client</span>
        <span className="font-mono text-[12px] text-[#2D3FE7]">{showClient ? app.clientKey : maskKey(app.clientKey)}</span>
        <button
          type="button"
          onClick={() => setShowClient((v) => !v)}
          aria-label={showClient ? `Sembunyikan client key ${app.name}` : `Tampilkan client key ${app.name}`}
          title={showClient ? "Sembunyikan" : "Tampilkan"}
          className="w-6 h-6 rounded-[7px] hover:bg-[#E2E8F0] text-[#64748B] inline-flex items-center justify-center cursor-pointer"
        >
          {showClient ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
        </button>
        <CopyButton value={app.clientKey} label={`Salin client key ${app.name}`} />
      </div>
    </div>
  );
}

export interface AppActions {
  onEdit: (a: AppItem) => void;
  onRollSecret: (a: AppItem) => void;
  onRollClient: (a: AppItem) => void;
  onDelete: (a: AppItem) => void;
  onWebhookLog: (a: AppItem) => void;
}

/** Menu ⋯ per aplikasi. */
function AppMenu({ app, actions }: { app: AppItem; actions: AppActions }) {
  // Posisi fixed dari tombol, supaya menu tidak terpotong wadah tabel yang bisa digulir.
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const open = pos !== null;
  useEffect(() => {
    if (!open) return;
    const close = () => setPos(null);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [open]);
  const items: { label: string; icon: typeof Pencil; run: (a: AppItem) => void; danger?: boolean }[] = [
    { label: "Edit aplikasi", icon: Pencil, run: actions.onEdit },
    { label: "Log webhook", icon: Webhook, run: actions.onWebhookLog },
    { label: "Ganti secret key", icon: RefreshCw, run: actions.onRollSecret },
    { label: "Ganti client key", icon: RefreshCw, run: actions.onRollClient },
    { label: "Hapus aplikasi", icon: Trash2, run: actions.onDelete, danger: true },
  ];
  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={(e) => {
          if (open) return setPos(null);
          const r = e.currentTarget.getBoundingClientRect();
          setPos({ top: r.bottom + 4, left: Math.max(8, r.right - 190) });
        }}
        aria-label={`Aksi untuk ${app.name}`}
        aria-expanded={open}
        className="w-8 h-8 rounded-full hover:bg-[#F3F6FA] text-[#475569] inline-flex items-center justify-center cursor-pointer"
      >
        <MoreHorizontal className="w-4 h-4" />
      </button>
      {open && (
        <>
          <button type="button" aria-hidden="true" tabIndex={-1} className="fixed inset-0 z-30 cursor-default" onClick={() => setPos(null)} />
          <div
            className="fixed z-40 w-[190px] bg-white rounded-[14px] p-1.5 shadow-[0_12px_32px_rgba(15,23,42,0.14)] border border-[#E2E8F0] animate-fade-in text-left"
            style={{ top: pos.top, left: pos.left }}
            role="menu"
          >
            {items.map(({ label, icon: Icon, run, danger }) => (
              <button
                key={label}
                type="button"
                role="menuitem"
                onClick={() => {
                  setPos(null);
                  run(app);
                }}
                className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-[10px] text-[12.5px] font-semibold cursor-pointer ${
                  danger ? "text-[#DC2626] hover:bg-[#FEF2F2]" : "text-[#334155] hover:bg-[#F3F6FA]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function AppsTable({ apps, merchantName, actions }: { apps: AppItem[]; merchantName: (id: string) => string; actions: AppActions }) {
  return (
    <TableShell minWidth="min-w-[500px]" cols={[["Aplikasi"], ["Key"], ["Webhook", "text-right"], [""]]}>
      {apps.map((a) => (
        <tr key={a.id}>
          <td className="py-3.5 pr-2">
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-bold text-[#0F172A]">{a.name}</span>
              <ModeTag mode={a.mode} />
            </div>
            <div className="text-[11.5px] font-medium text-[#64748B] mt-0.5">{merchantName(a.merchantId)}</div>
            <div className="text-[11px] text-[#94A3B8] mt-0.5">Dipakai {timeAgo(a.lastUsedAt)}</div>
          </td>
          <td className="py-3.5 pr-2">
            <AppKeys app={a} />
          </td>
          <td className="py-3.5 text-right">
            {a.webhookUrl ? (
              <span className="inline-block bg-[#DCFCE7] text-[#16A34A] text-[11px] font-bold px-3 py-1 rounded-full">Aktif</span>
            ) : (
              <span className="inline-block bg-[#FEF3C7] text-[#D97706] text-[11px] font-bold px-3 py-1 rounded-full whitespace-nowrap">Belum diatur</span>
            )}
          </td>
          <td className="py-3.5 pl-1 text-right w-[40px]">
            <AppMenu app={a} actions={actions} />
          </td>
        </tr>
      ))}
    </TableShell>
  );
}

export function AppShareTable({ rows }: { rows: { app: AppItem; amount: number; share: number }[] }) {
  return (
    <TableShell minWidth="min-w-[480px]" cols={[["Aplikasi"], ["Volume", "text-right"], ["Porsi", "text-right"]]}>
      {rows.map((r) => (
        <tr key={r.app.id}>
          <td className="py-3.5 text-[13px] font-bold">{r.app.name}</td>
          <td className="py-3.5 text-right text-[12.5px] font-bold tabular-nums">{rupiah(r.amount)}</td>
          <td className="py-3.5 text-right text-[12.5px] text-[#64748B] tabular-nums">{pct(r.share)}</td>
        </tr>
      ))}
    </TableShell>
  );
}
