import { useCallback, useEffect, useMemo, useState } from "react";
import { errorText, teamActions, type ConsoleOrg, type ConsoleUser, type Member, type MemberRole } from "../../lib/consoleApi";
import type { MemberAction } from "./constants";

/** Anggota tim org: dimuat sekali saat dashboard dibuka, lalu dimuat ulang setelah tiap perubahan. */
export function useTeam(org: ConsoleOrg, user: ConsoleUser) {
  const api = useMemo(() => teamActions(org.id), [org.id]);
  const [members, setMembers] = useState<Member[] | null>(null);
  const [invitesEnabled, setInvitesEnabled] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ tone: "ok" | "error"; text: string } | null>(null);
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [pendingMember, setPendingMember] = useState<{ kind: MemberAction; member: Member } | null>(null);

  const canInvite = org.role === "owner" || org.role === "admin";
  /** Sama dengan aturan gateway: hanya owner yang mengatur owner. */
  const canManage = (m: Member) => m.user_id !== user.id && (org.role === "owner" || (org.role === "admin" && m.role !== "owner"));
  const assignableRoles: MemberRole[] = org.role === "owner" ? ["owner", "admin", "developer", "viewer"] : ["admin", "developer", "viewer"];

  const reload = useCallback(async () => {
    try {
      const r = await api.list();
      setMembers(r.members);
      setInvitesEnabled(r.invites_enabled);
      setLoadError(null);
    } catch (err) {
      setLoadError(errorText(err));
    }
  }, [api]);
  useEffect(() => void reload(), [reload]);

  const say = (tone: "ok" | "error", text: string) => {
    setNotice({ tone, text });
    window.setTimeout(() => setNotice((n) => (n?.text === text ? null : n)), 5000);
  };

  const invite = async (email: string, role: MemberRole) => {
    const r = await api.invite(email, role);
    setIsInviteOpen(false);
    say("ok", r.email_sent ? `Undangan terkirim ke ${email}` : `${email} sudah punya akun dan langsung ditambahkan`);
    await reload();
  };

  const setRole = async (m: Member, role: MemberRole) => {
    try {
      await api.setRole(m.user_id, role);
      say("ok", `Peran ${m.email} diubah`);
    } catch (err) {
      say("error", errorText(err));
    }
    await reload();
  };

  const resend = async (m: Member) => {
    try {
      await api.resend(m.user_id);
      say("ok", `Undangan dikirim ulang ke ${m.email}`);
    } catch (err) {
      say("error", errorText(err));
    }
  };

  /** Keluarkan anggota, atau keluar sendiri (lalu kembali ke halaman masuk). */
  const confirmMemberAction = async () => {
    if (!pendingMember) return;
    await api.remove(pendingMember.member.user_id);
    if (pendingMember.kind === "leave") {
      window.location.assign("/dashboard");
      return;
    }
    say("ok", `${pendingMember.member.email} dikeluarkan dari organisasi`);
    setPendingMember(null);
    await reload();
  };

  return {
    members,
    invitesEnabled,
    loadError,
    notice,
    canInvite,
    canManage,
    assignableRoles,
    isInviteOpen,
    setIsInviteOpen,
    pendingMember,
    setPendingMember,
    reload,
    invite,
    setRole,
    resend,
    confirmMemberAction,
  };
}

export type TeamState = ReturnType<typeof useTeam>;
