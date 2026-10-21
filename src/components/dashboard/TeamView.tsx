import { AlertCircle, CheckCircle2, Loader2, LogOut, Mail, ShieldCheck, UserMinus, UserPlus } from "lucide-react";
import type { Member, MemberRole } from "../../lib/consoleApi";
import { dateTime } from "../../lib/data";
import { AccessRequestsPanel } from "./AccessRequestsPanel";
import { ROLE_INFO } from "./constants";
import { panelClass, primaryBtn } from "./styles";
import { Badge } from "./ui";
import type { DashboardState } from "./useDashboard";

const initials = (email: string) => (email.split("@")[0] ?? "?").slice(0, 2).toUpperCase();

const smallBtn =
  "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[10px] text-[11.5px] font-bold transition-colors cursor-pointer whitespace-nowrap";

function MemberRow({ m, d }: { m: Member; d: DashboardState }) {
  const { team, user } = d;
  const isMe = m.user_id === user.id;
  const manage = team.canManage(m);
  return (
    <li className="flex flex-wrap items-center gap-3 py-3.5 border-b border-dashed border-[#E2E8F0] last:border-0">
      <span className="w-9 h-9 rounded-full bg-[#DCE2FF] text-[#2D3FE7] text-[12px] font-extrabold flex items-center justify-center flex-shrink-0">
        {initials(m.email)}
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-[13px] font-bold text-[#0F172A] truncate">
          {m.email} {isMe && <span className="text-[#64748B] font-medium">(kamu)</span>}
        </div>
        <div className="text-[11.5px] text-[#64748B] truncate">
          {m.status === "active"
            ? `Aktif sejak ${dateTime(m.joined_at ?? m.invited_at)}`
            : `Diundang ${dateTime(m.invited_at)}${m.invited_by ? ` oleh ${m.invited_by}` : ""}`}
        </div>
      </div>
      {m.status === "invited" ? <Badge tone="amber">Diundang</Badge> : <Badge tone="green">Aktif</Badge>}
      {manage ? (
        <select
          aria-label={`Peran ${m.email}`}
          value={m.role}
          onChange={(e) => void team.setRole(m, e.target.value as MemberRole)}
          className="rounded-[10px] bg-[#F3F6FA] px-2.5 py-1.5 text-[12px] font-bold text-[#0F172A] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2D3FE7]"
        >
          {(team.assignableRoles.includes(m.role) ? team.assignableRoles : [m.role, ...team.assignableRoles]).map((r) => (
            <option key={r} value={r}>
              {ROLE_INFO[r].label}
            </option>
          ))}
        </select>
      ) : (
        <span className="text-[12px] font-bold text-[#334155] px-2.5">{ROLE_INFO[m.role].label}</span>
      )}
      <div className="flex gap-1.5">
        {manage && m.status === "invited" && team.invitesEnabled && (
          <button onClick={() => void team.resend(m)} className={`${smallBtn} bg-[#DCE2FF] text-[#2D3FE7] hover:bg-[#C7D2FE]`} title="Kirim ulang undangan">
            <Mail className="w-3.5 h-3.5" /> Kirim ulang
          </button>
        )}
        {manage && (
          <button
            onClick={() => team.setPendingMember({ kind: "remove", member: m })}
            className={`${smallBtn} bg-[#FEF2F2] text-[#DC2626] hover:bg-[#FEE2E2]`}
            title="Keluarkan dari organisasi"
          >
            <UserMinus className="w-3.5 h-3.5" /> Keluarkan
          </button>
        )}
        {isMe && (
          <button
            onClick={() => team.setPendingMember({ kind: "leave", member: m })}
            className={`${smallBtn} bg-[#F3F6FA] text-[#475569] hover:bg-[#E2E8F0]`}
            title="Keluar dari organisasi"
          >
            <LogOut className="w-3.5 h-3.5" /> Keluar
          </button>
        )}
      </div>
    </li>
  );
}

/** Tab Tim: anggota organisasi, undangan, dan peran. */
export function TeamView({ d }: { d: DashboardState }) {
  const { team, org } = d;
  const members = team.members;
  const invited = members?.filter((m) => m.status === "invited").length ?? 0;
  return (
    <>
      <AccessRequestsPanel a={d.access} />

      <div className={panelClass}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-1">
          <div>
            <h2 className="text-[16px] font-bold text-[#0F172A]">Anggota Tim · {org.name}</h2>
            <p className="text-[12px] text-[#64748B] mt-0.5">
              {members ? `${members.length} anggota${invited ? `, ${invited} menunggu undangan diterima` : ""}` : "Memuat anggota…"}
            </p>
          </div>
          {team.canInvite && (
            <button
              className={`${primaryBtn} inline-flex items-center gap-2`}
              onClick={() => team.setIsInviteOpen(true)}
              disabled={!team.invitesEnabled}
              title={team.invitesEnabled ? "Undang anggota" : "Undangan belum diaktifkan di gateway"}
            >
              <UserPlus className="w-4 h-4" /> Undang anggota
            </button>
          )}
        </div>

        {!team.invitesEnabled && team.canInvite && (
          <div className="mt-3 flex items-start gap-2 rounded-[12px] bg-[#FEF3C7] px-3 py-2.5 text-[12px] text-[#92400E]">
            <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
            Undangan belum aktif: gateway belum punya <code className="font-mono">SUPABASE_SERVICE_ROLE_KEY</code>.
          </div>
        )}
        {team.notice && (
          <div
            role="status"
            className={`mt-3 flex items-start gap-2 rounded-[12px] px-3 py-2.5 text-[12px] ${
              team.notice.tone === "ok" ? "bg-[#DCFCE7] text-[#166534]" : "bg-[#FEF2F2] text-[#B91C1C]"
            }`}
          >
            {team.notice.tone === "ok" ? <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" /> : <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />}
            {team.notice.text}
          </div>
        )}

        {team.loadError ? (
          <div className="mt-4 text-[12.5px] text-[#B91C1C]">
            {team.loadError}{" "}
            <button onClick={() => void team.reload()} className="font-bold underline cursor-pointer">
              Coba lagi
            </button>
          </div>
        ) : !members ? (
          <div className="flex items-center gap-2 text-[12.5px] text-[#64748B] py-8 justify-center">
            <Loader2 className="w-4 h-4 animate-spin" /> Memuat anggota…
          </div>
        ) : (
          <ul className="mt-2">
            {members.map((m) => (
              <MemberRow key={m.user_id} m={m} d={d} />
            ))}
          </ul>
        )}
      </div>

      <div className={panelClass}>
        <h2 className="text-[16px] font-bold text-[#0F172A] mb-3 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#2D3FE7]" /> Peran & akses
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {(Object.keys(ROLE_INFO) as MemberRole[]).map((r) => (
            <div key={r} className={`rounded-[14px] px-3.5 py-3 ${r === org.role ? "bg-[#EEF1FF] ring-1 ring-[#C7D2FE]" : "bg-[#F8FAFC]"}`}>
              <div className="text-[12.5px] font-bold text-[#0F172A]">
                {ROLE_INFO[r].label} {r === org.role && <span className="text-[#2D3FE7] font-semibold">· peranmu</span>}
              </div>
              <div className="text-[11.5px] text-[#64748B] mt-0.5">{ROLE_INFO[r].hint}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
