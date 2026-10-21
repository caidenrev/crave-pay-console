import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, CheckCircle2, ChevronLeft, ExternalLink, Loader2, RotateCcw, Store } from "lucide-react";
import { FullPageSpinner } from "../auth/AuthLayout";
import { CheckoutPreview } from "../components/checkout/CheckoutPreview";
import { Segmented, ThemeEditor } from "../components/checkout/ThemeEditor";
import { MerchantIcon } from "../components/brands";
import { panelClass, primaryBtn, softBtn } from "../components/dashboard/styles";
import { CodeBlock } from "../components/dashboard/ui";
import { defaultTheme, useCheckoutThemes, type CheckoutTheme } from "../lib/checkoutTheme";
import { errorText, loadConsole, themeActions, type ConsoleData, type ConsoleLoad } from "../lib/consoleApi";
import { fromTheme, toTheme } from "../lib/gateway";
import { POPUP_BROWSER, POPUP_SERVER, REDIRECT_BROWSER, REDIRECT_SERVER, WEBHOOK_SERVER } from "../content/integration";

function StepTitle({ n, title, hint }: { n: number; title: string; hint: string }) {
  return (
    <div className="flex items-start gap-2.5 mb-2">
      <span className="w-6 h-6 rounded-full bg-[#DCE2FF] text-[#2D3FE7] text-[12px] font-extrabold flex items-center justify-center flex-shrink-0">{n}</span>
      <div>
        <div className="text-[13px] font-bold text-[#0F172A]">{title}</div>
        <div className="text-[11.5px] text-[#64748B]">{hint}</div>
      </div>
    </div>
  );
}

const same = (a: CheckoutTheme, b: CheckoutTheme) => JSON.stringify(fromTheme(a)) === JSON.stringify(fromTheme(b));

/** Pengaturan tampilan checkout QRIS per merchant (disimpan di gateway), dengan pratinjau langsung. */
export default function CheckoutSettings() {
  const [load, setLoad] = useState<ConsoleLoad | null>(null);
  const reload = useCallback(() => {
    setLoad(null);
    void loadConsole().then(setLoad);
  }, []);
  useEffect(reload, [reload]);

  if (!load) return <FullPageSpinner label="Memuat merchant…" />;
  if (load.status !== "ok") {
    return (
      <div className="min-h-screen bg-[#F3F6FA] flex items-center justify-center p-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        <div className="bg-white rounded-[24px] card-shadow p-7 max-w-[420px] text-center">
          <AlertCircle className="w-8 h-8 text-[#DC2626] mx-auto" />
          <p className="mt-3 text-[14px] font-bold text-[#0F172A]">{load.status === "error" ? "Gagal memuat data" : "Akun belum tergabung organisasi"}</p>
          <p className="mt-1 text-[12.5px] text-[#64748B]">{load.status === "error" ? load.message : "Minta pemilik organisasi mengundangmu."}</p>
          <div className="mt-5 flex justify-center gap-2">
            <Link to="/dashboard" className={softBtn}>
              Ke dashboard
            </Link>
            {load.status === "error" && (
              <button onClick={reload} className={primaryBtn}>
                Coba lagi
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }
  return <ThemeSettings data={load.data} />;
}

function ThemeSettings({ data }: { data: ConsoleData }) {
  const { org, merchants, apps } = data;
  const api = useMemo(() => themeActions(org.id), [org.id]);
  const canSave = org.role !== "viewer";
  const demo = useCheckoutThemes(); // tema terakhir juga disalin ke halaman bayar contoh

  const [merchantId, setMerchantId] = useState(merchants[0]?.id ?? "");
  const merchant = merchants.find((m) => m.id === merchantId);
  const [saved, setSaved] = useState<Record<string, CheckoutTheme>>({});
  const [draft, setDraft] = useState<CheckoutTheme | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // tema merchant terpilih dari gateway (sekali per merchant)
  useEffect(() => {
    if (!merchant) return;
    setError(null);
    setNotice(null);
    if (saved[merchant.id]) {
      setDraft(saved[merchant.id]!);
      return;
    }
    setLoading(true);
    setDraft(null);
    api
      .get(merchant.id)
      .then((r) => {
        const t = toTheme(merchant.name, r.theme);
        setSaved((s) => ({ ...s, [merchant.id]: t }));
        setDraft(t);
      })
      .catch((err) => setError(errorText(err)))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [merchant?.id, api]);

  const savedTheme = merchant ? saved[merchant.id] : undefined;
  const dirty = !!draft && !!savedTheme && !same(draft, savedTheme);

  // halaman bayar contoh memakai tema yang sedang diedit
  useEffect(() => {
    if (merchant && draft) demo.saveTheme(merchant.id, draft);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draft, merchant?.id]);

  // peringatan sebelum meninggalkan halaman dengan perubahan belum disimpan
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const save = async () => {
    if (!merchant || !draft) return;
    setSaving(true);
    setError(null);
    try {
      await api.save(merchant.id, fromTheme(draft));
      setSaved((s) => ({ ...s, [merchant.id]: draft }));
      setNotice("Tersimpan. Popup dan halaman bayar merchant ini langsung memakai tampilan baru.");
      window.setTimeout(() => setNotice(null), 5000);
    } catch (err) {
      setError(errorText(err));
    } finally {
      setSaving(false);
    }
  };

  const pick = (id: string) => {
    if (dirty && !window.confirm("Perubahan tampilan belum disimpan. Pindah merchant dan buang perubahan?")) return;
    setMerchantId(id);
  };

  // client key untuk contoh kode: aplikasi live merchant ini, kalau ada
  const merchantApps = apps.filter((a) => a.merchantId === merchantId);
  const app = merchantApps.find((a) => a.mode === "live") ?? merchantApps[0];
  const theme = draft ?? defaultTheme(merchant?.name ?? "Toko");
  const [embed, setEmbed] = useState<"popup" | "redirect">("popup");
  useEffect(() => setEmbed(theme.layout === "card" ? "redirect" : "popup"), [theme.layout]);

  return (
    <div className="min-h-screen bg-[#F3F6FA] text-[#0F172A] antialiased py-5 px-4 sm:px-6 lg:px-8" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <div className="w-full max-w-[1340px] mx-auto">
        <header className="bg-white rounded-[24px] card-shadow px-5 py-4 flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <Link
              to="/dashboard"
              aria-label="Kembali ke dashboard"
              className="w-9 h-9 rounded-full bg-[#F3F6FA] hover:bg-[#E2E8F0] flex items-center justify-center text-[#475569]"
            >
              <ChevronLeft className="w-4 h-4" />
            </Link>
            <div>
              <h1 className="text-[18px] font-extrabold tracking-tight">Tampilan Checkout</h1>
              <p className="text-[12.5px] text-[#64748B]">Atur popup dan halaman bayar QRIS untuk tiap merchant · {org.name}</p>
            </div>
          </div>

          {merchants.length > 0 && (
            <div className="flex items-center gap-2 overflow-x-auto max-w-full" role="tablist" aria-label="Pilih merchant">
              {merchants.map((m) => {
                const active = m.id === merchantId;
                return (
                  <button
                    key={m.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => pick(m.id)}
                    className={`flex items-center gap-2 pl-1 pr-3 py-1 rounded-full border text-[12.5px] whitespace-nowrap cursor-pointer transition-colors ${
                      active ? "border-[#2D3FE7] bg-[#EEF1FF] font-bold text-[#2D3FE7]" : "border-[#E2E8F0] font-medium text-[#334155] hover:bg-[#F8FAFC]"
                    }`}
                  >
                    <MerchantIcon provider={m.provider} size={28} />
                    {m.name}
                  </button>
                );
              })}
            </div>
          )}
        </header>

        {merchants.length === 0 ? (
          <div className={`${panelClass} text-center py-14`}>
            <Store className="w-9 h-9 text-[#94A3B8] mx-auto" />
            <p className="mt-3 text-[15px] font-bold">Belum ada merchant</p>
            <p className="mt-1 text-[12.5px] text-[#64748B]">Hubungkan merchant ShopeePay dulu di tab Merchant, lalu atur tampilan checkout-nya di sini.</p>
            <Link to="/dashboard" className={`${primaryBtn} inline-block mt-5`}>
              Ke dashboard
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-5 items-start">
            <div className="bg-white rounded-[24px] card-shadow px-5 py-1 lg:sticky lg:top-5">
              {loading || !draft ? (
                <div className="py-16 flex items-center justify-center gap-2 text-[12.5px] text-[#64748B]">
                  {error ? (
                    <span className="text-[#B91C1C]">{error}</span>
                  ) : (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Memuat tema…
                    </>
                  )}
                </div>
              ) : (
                <>
                  <ThemeEditor theme={draft} onChange={setDraft} />
                  <div className="py-4 space-y-3 border-t border-[#F1F5F9]">
                    {error && (
                      <p role="alert" className="flex items-start gap-2 rounded-[12px] bg-[#FEF2F2] px-3 py-2 text-[12px] text-[#B91C1C]">
                        <AlertCircle className="w-4 h-4 mt-px flex-shrink-0" /> {error}
                      </p>
                    )}
                    {notice && (
                      <p role="status" className="flex items-start gap-2 rounded-[12px] bg-[#DCFCE7] px-3 py-2 text-[12px] text-[#166534]">
                        <CheckCircle2 className="w-4 h-4 mt-px flex-shrink-0" /> {notice}
                      </p>
                    )}
                    {!canSave && <p className="text-[11.5px] text-[#92400E] bg-[#FEF3C7] rounded-[12px] px-3 py-2">Peran Viewer hanya bisa melihat. Minta admin untuk menyimpan perubahan.</p>}
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setDraft(defaultTheme(merchant!.name))}
                        className={`${softBtn} inline-flex items-center gap-1.5`}
                        title="Kembalikan ke tampilan bawaan (perlu disimpan)"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Bawaan
                      </button>
                      <div className="flex items-center gap-2">
                        {dirty && (
                          <button type="button" onClick={() => savedTheme && setDraft(savedTheme)} className={softBtn}>
                            Batalkan
                          </button>
                        )}
                        <button type="button" onClick={() => void save()} disabled={!dirty || saving || !canSave} className={`${primaryBtn} inline-flex items-center gap-2`}>
                          {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                          {dirty ? "Simpan" : "Tersimpan"}
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="flex flex-col gap-5 min-w-0">
              <div className={panelClass}>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <h2 className="text-[16px] font-bold">
                    Pratinjau {dirty && <span className="ml-1 text-[11px] font-bold text-[#D97706] bg-[#FEF3C7] rounded-full px-2 py-0.5 align-middle">belum disimpan</span>}
                  </h2>
                  <Link
                    to={`/pay/demo?m=${encodeURIComponent(merchantId)}`}
                    target="_blank"
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#2D3FE7] hover:underline"
                  >
                    Buka halaman bayar contoh <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <CheckoutPreview key={merchantId} theme={theme} />
              </div>

              <div className={panelClass}>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-1">
                  <h2 className="text-[16px] font-bold">Pasang di aplikasimu</h2>
                  <div className="w-full sm:w-[280px]">
                    <Segmented
                      ariaLabel="Cara pasang"
                      value={embed}
                      onChange={setEmbed}
                      options={[
                        { value: "popup", label: "Popup (JS)" },
                        { value: "redirect", label: "Halaman bayar" },
                      ]}
                    />
                  </div>
                </div>
                <p className="text-[12.5px] text-[#64748B] mb-4">
                  {embed === "popup"
                    ? "Popup muncul di atas halaman tokomu, seperti Snap di Midtrans: server membuat tagihan dengan secret key, browser membuka popup dengan client key. Tampilannya otomatis memakai tema merchant ini."
                    : "Arahkan pelanggan ke halaman bayar Crave Pay (redirect_url). Cocok kalau aplikasimu tidak bisa memasang JavaScript."}
                </p>
                <div className="mb-5 rounded-[14px] bg-[#F3F6FA] px-4 py-3 text-[12px] text-[#334155] leading-relaxed">
                  Cukup <b>2 key</b>: secret key di server dan client key di halaman. <b>Token</b> dibuat otomatis setiap kali server membuat tagihan (seperti Snap
                  Token di Midtrans), berlaku untuk satu tagihan saja. Contoh memakai Node/Express; <code className="font-mono">order.id</code> dan{" "}
                  <code className="font-mono">order.total</code> diambil dari pesanan di database-mu.
                </div>
                <div className="space-y-5">
                  <div>
                    <StepTitle n={1} title="Server: buat tagihan dari pesanan" hint="Simpan secret key di env CRAVEPAY_SECRET_KEY. Sama seperti Server Key di Midtrans." />
                    <CodeBlock code={embed === "popup" ? POPUP_SERVER : REDIRECT_SERVER} />
                  </div>
                  <div>
                    <StepTitle
                      n={2}
                      title={embed === "popup" ? "Browser: tombol Bayar membuka popup" : "Browser: tombol Bayar"}
                      hint={
                        embed === "redirect"
                          ? "Form biasa yang memanggil route di langkah 1; pelanggan diarahkan ke halaman bayar."
                          : app
                            ? `Client key ${app.name} sudah terisi. Sama seperti Client Key di Midtrans.`
                            : "Merchant ini belum punya aplikasi; buat API key dulu untuk mendapat client key."
                      }
                    />
                    <CodeBlock code={embed === "popup" ? POPUP_BROWSER(app?.clientKey ?? "pgk_pub_xxxxxxxxxxxx") : REDIRECT_BROWSER} />
                  </div>
                  <div>
                    <StepTitle n={3} title="Server: tandai pesanan lunas" hint="Percayai webhook atau cek status dari server, bukan onSuccess di browser." />
                    <CodeBlock code={WEBHOOK_SERVER} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
