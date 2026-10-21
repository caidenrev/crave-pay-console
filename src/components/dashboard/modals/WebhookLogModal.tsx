import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertCircle, ChevronDown, Loader2, RefreshCw, Send } from "lucide-react";
import { errorText, webhookActions, type WebhookEvent } from "../../../lib/consoleApi";
import { dateTime, type AppItem } from "../../../lib/data";
import { primaryBtn, softBtn } from "../styles";
import { Badge, CodeBlock, Modal, ModalHeading } from "../ui";

const STATUS: Record<WebhookEvent["status"], { label: string; tone: "green" | "amber" | "gray" }> = {
  delivered: { label: "Terkirim", tone: "green" },
  pending: { label: "Dicoba ulang", tone: "amber" },
  failed: { label: "Gagal", tone: "gray" },
};

const TYPE_LABEL: Record<string, string> = { "invoice.paid": "Tagihan lunas", "invoice.expired": "Tagihan kedaluwarsa", ping: "Ping uji" };

/** Kode HTTP terakhir; 0 = server toko tidak membalas (timeout / tidak terjangkau). */
function HttpCode({ code }: { code: number }) {
  if (!code) return <span className="font-mono text-[11px] text-[#94A3B8]">—</span>;
  const ok = code >= 200 && code < 300;
  return <span className={`font-mono text-[11px] font-bold ${ok ? "text-[#16A34A]" : "text-[#DC2626]"}`}>HTTP {code}</span>;
}

function EventRow({ ev, open, onToggle, onResend, busy }: { ev: WebhookEvent; open: boolean; onToggle: () => void; onResend: () => void; busy: boolean }) {
  const s = STATUS[ev.status];
  return (
    <li className="border border-[#E2E8F0] rounded-[14px]">
      <button type="button" onClick={onToggle} aria-expanded={open} className="w-full flex items-center gap-3 px-3.5 py-3 text-left cursor-pointer hover:bg-[#F8FAFC] rounded-[14px]">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[12.5px] font-bold text-[#0F172A]">{TYPE_LABEL[ev.type] ?? ev.type}</span>
            <span className="font-mono text-[10.5px] text-[#94A3B8]">{ev.type}</span>
          </div>
          <div className="text-[11.5px] text-[#64748B] mt-0.5 truncate">
            {dateTime(ev.created_at)} · {ev.attempts}× dikirim · tagihan <span className="font-mono">{ev.invoice_id}</span>
          </div>
        </div>
        <HttpCode code={ev.last_status} />
        <Badge tone={s.tone}>{s.label}</Badge>
        <ChevronDown className={`w-4 h-4 text-[#94A3B8] transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="px-3.5 pb-3.5 space-y-3">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[11.5px]">
            <dt className="text-[#64748B]">ID event</dt>
            <dd className="font-mono text-[#0F172A] truncate">{ev.id}</dd>
            {ev.last_attempt_at && (
              <>
                <dt className="text-[#64748B]">Percobaan terakhir</dt>
                <dd className="text-[#0F172A]">{dateTime(ev.last_attempt_at)}</dd>
              </>
            )}
            {ev.delivered_at && (
              <>
                <dt className="text-[#64748B]">Terkirim</dt>
                <dd className="text-[#0F172A]">{dateTime(ev.delivered_at)}</dd>
              </>
            )}
            {ev.status === "pending" && ev.next_attempt_at && (
              <>
                <dt className="text-[#64748B]">Dicoba lagi otomatis</dt>
                <dd className="text-[#0F172A]">{dateTime(ev.next_attempt_at)}</dd>
              </>
            )}
          </dl>
          {ev.last_error && (
            <p className="flex items-start gap-2 rounded-[10px] bg-[#FEF2F2] px-3 py-2 text-[11.5px] text-[#B91C1C] break-words">
              <AlertCircle className="w-3.5 h-3.5 mt-px flex-shrink-0" /> {ev.last_error}
            </p>
          )}
          <div>
            <div className="text-[11px] font-bold text-[#64748B] mb-1">Payload</div>
            <CodeBlock code={JSON.stringify(ev.payload, null, 2)} />
          </div>
          <div className="flex justify-end">
            <button type="button" onClick={onResend} disabled={busy} className={`${primaryBtn} inline-flex items-center gap-2`}>
              {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
              Kirim ulang sekarang
            </button>
          </div>
        </div>
      )}
    </li>
  );
}

/** Riwayat pengiriman webhook satu aplikasi (50 terbaru) + kirim ulang manual. */
export function WebhookLogModal({ app, orgId, onClose, onEditApp }: { app: AppItem; orgId: string; onClose: () => void; onEditApp: () => void }) {
  const api = useMemo(() => webhookActions(orgId), [orgId]);
  const [events, setEvents] = useState<WebhookEvent[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setEvents((await api.list(app.id)).events);
      setError(null);
    } catch (err) {
      setError(errorText(err));
    } finally {
      setLoading(false);
    }
  }, [api, app.id]);
  useEffect(() => void load(), [load]);

  const resend = async (ev: WebhookEvent) => {
    setBusy(ev.id);
    setNotice(null);
    try {
      const res = await api.resend(app.id, ev.id);
      setEvents((list) => list?.map((e) => (e.id === ev.id ? res : e)) ?? null);
      setNotice(
        res.success
          ? { ok: true, text: `Terkirim ulang, server toko membalas HTTP ${res.last_status}.` }
          : { ok: false, text: `Gagal: ${res.last_error || "server toko tidak membalas"}` },
      );
    } catch (err) {
      setNotice({ ok: false, text: errorText(err) });
    } finally {
      setBusy(null);
    }
  };

  const failing = events?.filter((e) => e.status !== "delivered").length ?? 0;

  return (
    <Modal wide onClose={onClose} title={<ModalHeading title={`Log webhook · ${app.name}`} subtitle={app.webhookUrl ?? "URL webhook belum diatur"} />}>
      {!app.webhookUrl && (
        <div className="mb-3 flex items-center justify-between gap-3 rounded-[12px] bg-[#FEF3C7] px-3 py-2.5 text-[12px] text-[#92400E]">
          <span>Aplikasi ini belum punya URL webhook, jadi tidak ada event yang dikirim.</span>
          <button type="button" onClick={onEditApp} className="font-bold underline cursor-pointer whitespace-nowrap">
            Atur URL
          </button>
        </div>
      )}
      <div className="flex items-center justify-between gap-3 mb-3">
        <p className="text-[11.5px] text-[#64748B]">
          50 event terbaru. Gagal dicoba ulang otomatis hingga ±1 hari{failing ? ` · ${failing} belum terkirim` : ""}.
        </p>
        <button type="button" onClick={() => void load()} disabled={loading} className={`${softBtn} inline-flex items-center gap-1.5 !py-1.5 whitespace-nowrap flex-shrink-0`}>
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} /> Muat ulang
        </button>
      </div>
      {notice && (
        <p role="status" className={`mb-3 rounded-[12px] px-3 py-2 text-[12px] ${notice.ok ? "bg-[#DCFCE7] text-[#166534]" : "bg-[#FEF2F2] text-[#B91C1C]"}`}>
          {notice.text}
        </p>
      )}
      {error ? (
        <p className="text-[12.5px] text-[#B91C1C]">{error}</p>
      ) : !events ? (
        <div className="flex items-center justify-center gap-2 py-10 text-[12.5px] text-[#64748B]">
          <Loader2 className="w-4 h-4 animate-spin" /> Memuat log…
        </div>
      ) : events.length === 0 ? (
        <p className="py-10 text-center text-[12.5px] text-[#64748B]">
          Belum ada event. Event dikirim saat tagihan lunas atau kedaluwarsa; coba buat tagihan uji lalu simulasikan lunas.
        </p>
      ) : (
        <ul className="space-y-2">
          {events.map((ev) => (
            <EventRow key={ev.id} ev={ev} open={open === ev.id} onToggle={() => setOpen((o) => (o === ev.id ? null : ev.id))} onResend={() => void resend(ev)} busy={busy === ev.id} />
          ))}
        </ul>
      )}
    </Modal>
  );
}
