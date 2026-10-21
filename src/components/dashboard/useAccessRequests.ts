import { useCallback, useEffect, useMemo, useState } from "react";
import { ConsoleError, accessActions, errorText, type AccessRequest, type AccessStatus, type ConsoleOrg } from "../../lib/consoleApi";

/**
 * Permintaan akses untuk platform admin. Untuk pengguna lain gateway membalas
 * 403, dan panelnya tidak ditampilkan sama sekali.
 */
export function useAccessRequests(org: ConsoleOrg) {
  const api = useMemo(() => accessActions(org.id), [org.id]);
  const mayAccess = org.role === "owner" || org.role === "admin";
  const [allowed, setAllowed] = useState(false);
  const [status, setStatus] = useState<AccessStatus>("pending");
  const [requests, setRequests] = useState<AccessRequest[] | null>(null);
  const [pendingCount, setPendingCount] = useState(0);
  const [invitesEnabled, setInvitesEnabled] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [approving, setApproving] = useState<AccessRequest | null>(null);
  const [rejecting, setRejecting] = useState<AccessRequest | null>(null);

  const reload = useCallback(async () => {
    if (!mayAccess) return;
    try {
      const r = await api.list(status);
      setAllowed(true);
      setRequests(r.requests);
      setInvitesEnabled(r.invites_enabled);
      if (status === "pending") setPendingCount(r.requests.length);
      setLoadError(null);
    } catch (err) {
      if (err instanceof ConsoleError && err.status === 403) setAllowed(false);
      else setLoadError(errorText(err));
    }
  }, [api, status, mayAccess]);
  useEffect(() => void reload(), [reload]);

  const say = (text: string) => {
    setNotice(text);
    window.setTimeout(() => setNotice((n) => (n === text ? null : n)), 6000);
  };

  const approve = async (r: AccessRequest, orgName: string) => {
    const res = await api.approve(r.id, orgName);
    setApproving(null);
    say(
      res.email_sent
        ? `Disetujui: organisasi "${res.org.name}" dibuat dan undangan dikirim ke ${r.email}`
        : `Disetujui: ${r.email} sudah punya akun dan langsung menjadi owner "${res.org.name}"`,
    );
    await reload();
  };

  const reject = async (r: AccessRequest) => {
    await api.reject(r.id);
    setRejecting(null);
    say(`Permintaan ${r.email} ditolak`);
    await reload();
  };

  return {
    allowed,
    status,
    setStatus,
    requests,
    pendingCount,
    invitesEnabled,
    loadError,
    notice,
    approving,
    setApproving,
    rejecting,
    setRejecting,
    reload,
    approve,
    reject,
  };
}

export type AccessState = ReturnType<typeof useAccessRequests>;
