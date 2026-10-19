import React from "react";
import { Calendar } from "lucide-react";
import { renderAvatar } from "../art";
import { dateTime, pct, rupiah, rupiahShort, timeAgo, type AppItem, type Invoice, type Merchant } from "../../lib/data";
import { MerchantStatusPill, ModeTag, StatusPill } from "./ui";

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
              {renderAvatar(m.avatarType)}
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

export function AppsTable({ apps, merchantName }: { apps: AppItem[]; merchantName: (id: string) => string }) {
  return (
    <TableShell
      minWidth="min-w-[560px]"
      cols={[["Aplikasi"], ["API key"], ["Terakhir dipakai"], ["Webhook", "text-right"]]}
    >
      {apps.map((a) => (
        <tr key={a.id}>
          <td className="py-3.5 pr-2">
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-bold text-[#0F172A]">{a.name}</span>
              <ModeTag mode={a.mode} />
            </div>
            <div className="text-[11.5px] font-medium text-[#64748B] mt-0.5">{merchantName(a.merchantId)}</div>
          </td>
          <td className="py-3.5 pr-2 font-mono text-[12px] text-[#334155]">{a.keyPreview}</td>
          <td className="py-3.5 pr-2 text-[12.5px] text-[#1E293B]">{timeAgo(a.lastUsedAt)}</td>
          <td className="py-3.5 text-right">
            {a.webhookUrl ? (
              <span className="inline-block bg-[#DCFCE7] text-[#16A34A] text-[11px] font-bold px-3 py-1 rounded-full">Aktif</span>
            ) : (
              <span className="inline-block bg-[#FEF3C7] text-[#D97706] text-[11px] font-bold px-3 py-1 rounded-full">Belum diatur</span>
            )}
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
