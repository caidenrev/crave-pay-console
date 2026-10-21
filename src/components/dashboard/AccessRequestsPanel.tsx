import { AlertCircle, Building2, CheckCircle2, Inbox, Loader2, Mail, Phone } from "lucide-react";
import type { AccessRequest, AccessStatus } from "../../lib/consoleApi";
import { dateTime } from "../../lib/data";
import { UserAvatar } from "../avatars";
import { panelClass } from "./styles";
import { Badge } from "./ui";
import type { AccessState } from "./useAccessRequests";

const TABS: { label: string; status: AccessStatus }[] = [
  { label: "Menunggu", status: "pending" },
  { label: "Disetujui", status: "approved" },
  { label: "Ditolak", status: "rejected" },
];

const smallBtn = "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] text-[11.5px] font-bold transition-colors cursor-pointer whitespace-nowrap";

function RequestCard({ r, a }: { r: AccessRequest; a: AccessState }) {
  return (
    <li className="rounded-[16px] border border-[#E2E8F0] p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex items-start gap-3">
          <UserAvatar seed={r.email} size={36} />
          <div className="min-w-0">
            <div className="text-[13.5px] font-bold text-[#0F172A]">{r.name}</div>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-[#64748B]">
              <a href={`mailto:${r.email}`} className="inline-flex items-center gap-1 hover:text-[#2D3FE7]">
                <Mail className="w-3.5 h-3.5" /> {r.email}
              </a>
              <a href={`https://wa.me/${r.phone.replace(/\D/g, "").replace(/^0/, "62")}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#2D3FE7]">
                <Phone className="w-3.5 h-3.5" /> {r.phone}
              </a>
              {r.company && (
                <span className="inline-flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" /> {r.company}
                </span>
              )}
            </div>
          </div>
        </div>
        <span className="text-[11px] text-[#94A3B8] whitespace-nowrap">{dateTime(r.created_at)}</span>
      </div>
      <p className="mt-3 rounded-[12px] bg-[#F8FAFC] px-3 py-2.5 text-[12.5px] text-[#334155] leading-relaxed whitespace-pre-wrap break-words">{r.reason}</p>
      {r.status === "pending" ? (
        <div className="mt-3 flex justify-end gap-2">
          <button onClick={() => a.setRejecting(r)} className={`${smallBtn} bg-[#F3F6FA] text-[#475569] hover:bg-[#E2E8F0]`}>
            Tolak
          </button>
          <button
            onClick={() => a.setApproving(r)}
            disabled={!a.invitesEnabled}
            title={a.invitesEnabled ? "Buat organisasi baru & undang sebagai owner" : "Undangan belum aktif di gateway"}
            className={`${smallBtn} bg-[#2D3FE7] text-white hover:bg-[#1E2FD6] disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            Setujui &amp; undang
          </button>
        </div>
      ) : (
        <div className="mt-3 flex items-center gap-2 text-[11.5px] text-[#64748B]">
          {r.status === "approved" ? <Badge tone="green">Disetujui</Badge> : <Badge tone="gray">Ditolak</Badge>}
          {r.decided_by && <span>oleh {r.decided_by}</span>}
          {r.decided_at && <span>· {dateTime(r.decided_at)}</span>}
        </div>
      )}
    </li>
  );
}

/** Permintaan akses dari landing page. Hanya tampil untuk platform admin. */
export function AccessRequestsPanel({ a }: { a: AccessState }) {
  if (!a.allowed) return null;
  return (
    <div className={panelClass}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-1">
        <div>
          <h2 className="text-[16px] font-bold text-[#0F172A] flex items-center gap-2">
            <Inbox className="w-4 h-4 text-[#2D3FE7]" /> Permintaan akses
            {a.pendingCount > 0 && <Badge tone="amber">{a.pendingCount} baru</Badge>}
          </h2>
          <p className="text-[12px] text-[#64748B] mt-0.5">Dari formulir "Minta akses". Menyetujui membuat organisasi baru milik pemohon.</p>
        </div>
        <div className="flex gap-1 rounded-full bg-[#F3F6FA] p-1" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.status}
              role="tab"
              aria-selected={a.status === t.status}
              onClick={() => a.setStatus(t.status)}
              className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold cursor-pointer ${a.status === t.status ? "bg-white text-[#0F172A] shadow-sm" : "text-[#64748B]"}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {a.notice && (
        <div role="status" className="mt-3 flex items-start gap-2 rounded-[12px] bg-[#DCFCE7] text-[#166534] px-3 py-2.5 text-[12px]">
          <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" /> {a.notice}
        </div>
      )}
      {!a.invitesEnabled && (
        <div className="mt-3 flex items-start gap-2 rounded-[12px] bg-[#FEF3C7] px-3 py-2.5 text-[12px] text-[#92400E]">
          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" /> Undangan belum aktif, jadi permintaan belum bisa disetujui.
        </div>
      )}

      {a.loadError ? (
        <p className="mt-4 text-[12.5px] text-[#B91C1C]">
          {a.loadError}{" "}
          <button onClick={() => void a.reload()} className="font-bold underline cursor-pointer">
            Coba lagi
          </button>
        </p>
      ) : !a.requests ? (
        <div className="flex items-center justify-center gap-2 py-8 text-[12.5px] text-[#64748B]">
          <Loader2 className="w-4 h-4 animate-spin" /> Memuat permintaan…
        </div>
      ) : a.requests.length === 0 ? (
        <p className="py-8 text-center text-[12.5px] text-[#64748B]">
          {a.status === "pending" ? "Belum ada permintaan baru." : "Belum ada riwayat."}
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {a.requests.map((r) => (
            <RequestCard key={r.id} r={r} a={a} />
          ))}
        </ul>
      )}
    </div>
  );
}
