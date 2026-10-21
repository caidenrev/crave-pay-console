import React, { useCallback, useEffect, useRef, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { AlertCircle, Loader2 } from "lucide-react";
import { CheckoutOverlay, QrisCheckout } from "../components/checkout/QrisCheckout";
import { fetchCheckout, type CheckoutResult, type CheckoutView } from "../lib/gateway";

const POLL_MS = 4000;

type FailReason = Extract<CheckoutResult, { ok: false }>["reason"];

const ERROR_TEXT: Record<FailReason, { title: string; body: string }> = {
  not_found: { title: "Tautan pembayaran tidak berlaku", body: "Tagihan tidak ditemukan atau tautannya sudah kedaluwarsa. Kembali ke toko untuk membuat pembayaran baru." },
  unauthorized: { title: "Tautan pembayaran tidak lengkap", body: "Tautan ini tidak memuat kunci toko. Buka ulang pembayaran dari aplikasi tokonya." },
  network: { title: "Tidak bisa terhubung", body: "Periksa koneksi internetmu, lalu coba lagi." },
  server: { title: "Layanan sedang bermasalah", body: "Coba lagi beberapa saat lagi." },
};

function StatusCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full min-h-[100dvh] flex flex-col items-center justify-center sm:block sm:min-h-0 sm:max-w-[360px] bg-white sm:rounded-[24px] sm:border sm:border-[#E2E8F0] sm:shadow-[0_24px_60px_rgba(15,23,42,0.18)] p-6 text-center animate-fade-in">
      {children}
    </div>
  );
}

/**
 * Halaman bayar QRIS (hosted checkout) di /i/:token?ck=<client key>.
 * Dengan ?embed=1 halaman ini tampil sebagai popup di dalam iframe checkout.js
 * dan mengabari halaman toko lewat postMessage (hanya ke ?origin= yang diberikan).
 */
export default function CheckoutPage() {
  const { token = "" } = useParams();
  const [params] = useSearchParams();
  const clientKey = params.get("ck") ?? "";
  const embed = params.get("embed") === "1";
  const parentOrigin = params.get("origin") ?? "";

  const [view, setView] = useState<CheckoutView | null>(null);
  const [error, setError] = useState<FailReason | null>(clientKey ? null : "unauthorized");
  const [checking, setChecking] = useState(false);
  const [left, setLeft] = useState(false);
  const notifiedPaid = useRef(false);
  const hasView = useRef(false);

  const post = useCallback(
    (type: "success" | "expired" | "close", extra: Record<string, unknown> = {}) => {
      if (!embed || !parentOrigin || window.parent === window) return;
      window.parent.postMessage({ source: "cravepay", type, ...extra }, parentOrigin);
    },
    [embed, parentOrigin],
  );

  const load = useCallback(
    async (manual = false) => {
      if (!clientKey) return;
      if (manual) setChecking(true);
      const res = await fetchCheckout(token, clientKey);
      if (manual) setChecking(false);
      if (res.ok) {
        hasView.current = true;
        setView(res.view);
        setError(null);
      } else if (res.reason !== "network" || !hasView.current) {
        // gangguan jaringan sesaat tidak menghapus QR yang sudah tampil
        setError(res.reason);
      }
    },
    [token, clientKey],
  );

  // muat pertama
  useEffect(() => {
    void load();
  }, [load]);

  // cek berkala selama masih menunggu dan tab terlihat
  const pending = view?.status === "pending";
  useEffect(() => {
    if (!pending) return;
    const t = window.setInterval(() => {
      if (document.visibilityState === "visible") void load();
    }, POLL_MS);
    return () => window.clearInterval(t);
  }, [pending, load]);

  // kabari toko sekali saat lunas
  useEffect(() => {
    if (view?.status === "paid" && !notifiedPaid.current) {
      notifiedPaid.current = true;
      post("success", { result: { order_id: view.orderId, status: "paid", paid_at: view.paidAt ? new Date(view.paidAt).toISOString() : null } });
    }
  }, [view, post]);

  // di dalam iframe, latar halaman harus transparan supaya halaman toko terlihat
  useEffect(() => {
    if (!embed) return;
    const els = [document.documentElement, document.body];
    const prev = els.map((el) => el.style.background);
    els.forEach((el) => (el.style.background = "transparent"));
    return () => els.forEach((el, i) => (el.style.background = prev[i]!));
  }, [embed]);

  /** Tutup popup (embed) atau kembali ke halaman toko (hosted). */
  const leave = () => {
    if (embed) return post("close");
    if (window.history.length > 1) window.history.back();
    else setLeft(true);
  };

  let content: React.ReactNode;
  if (left) {
    content = (
      <StatusCard>
        <p className="text-[14px] font-bold text-[#0F172A]">Kamu bisa menutup halaman ini.</p>
      </StatusCard>
    );
  } else if (error) {
    const e = ERROR_TEXT[error];
    content = (
      <StatusCard>
        <AlertCircle className="w-10 h-10 text-[#94A3B8] mx-auto" />
        <h1 className="text-[16px] font-extrabold text-[#0F172A] mt-3">{e.title}</h1>
        <p className="text-[12.5px] text-[#64748B] mt-1.5">{e.body}</p>
        <div className="mt-5 flex flex-col gap-2">
          {(error === "network" || error === "server") && (
            <button type="button" onClick={() => void load(true)} className="w-full py-2.5 rounded-[12px] bg-[#2D3FE7] text-white text-[13px] font-bold cursor-pointer">
              Coba lagi
            </button>
          )}
          {embed && (
            <button type="button" onClick={leave} className="w-full py-2.5 rounded-[12px] bg-[#F3F6FA] text-[#475569] text-[13px] font-bold cursor-pointer">
              Tutup
            </button>
          )}
        </div>
      </StatusCard>
    );
  } else if (!view) {
    content = (
      <StatusCard>
        <Loader2 className="w-8 h-8 text-[#2D3FE7] mx-auto animate-spin" />
        <p className="text-[13px] font-semibold text-[#334155] mt-3">Menyiapkan pembayaran…</p>
      </StatusCard>
    );
  } else {
    content = (
      <QrisCheckout
        theme={{ ...view.theme, layout: embed ? "popup" : "card" }}
        invoice={{
          orderId: view.orderId,
          amount: view.amount,
          qrString: view.qrString || " ",
          expiresAt: view.expiresAt,
          validForMs: Math.max(view.expiresAt - view.createdAt, 1),
        }}
        state={view.status}
        checking={checking}
        onCheck={() => void load(true)}
        onCancel={leave}
        onClose={embed ? leave : undefined}
        onRetry={() => {
          post("expired", { result: { order_id: view.orderId, status: "expired" } });
          leave();
        }}
        retryLabel="Kembali ke toko"
        onDone={leave}
      />
    );
  }

  if (view?.test) {
    content = (
      <>
        <div
          role="note"
          className="w-full text-center sm:w-auto sm:fixed sm:top-3 sm:left-1/2 sm:-translate-x-1/2 z-[1000] sm:rounded-full bg-[#F59E0B] text-[#1F2937] text-[11.5px] font-extrabold tracking-wide px-3.5 py-1.5 sm:shadow-lg whitespace-nowrap"
        >
          MODE TEST · QR tidak bisa dibayar, gunakan simulasi
        </div>
        {content}
      </>
    );
  }

  if (embed) return <CheckoutOverlay>{content}</CheckoutOverlay>;
  const dark = view?.theme.appearance === "dark";
  return (
    <main className="min-h-screen flex flex-col items-center sm:justify-center gap-4 p-0 sm:p-4" style={{ background: dark ? "#020617" : "#F3F6FA" }}>
      {content}
    </main>
  );
}
