import React, { useState } from "react";
import { AlertCircle, Eye, EyeOff, Loader2 } from "lucide-react";
import { ConsoleError, OTP_CHANNEL, errorText, type AccessRequest, type ConsoleActions, type Member, type MemberRole, type TestInvoice } from "../../../lib/consoleApi";
import { rupiah, type AppItem, type Merchant, type Mode } from "../../../lib/data";
import { ROLE_INFO, type KeyAction, type MemberAction, type MerchantAction } from "../constants";
import { WalletLogo, type WalletId } from "../../brands";
import { inputClass, labelClass, primaryBtn, softBtn } from "../styles";
import { Modal, ModalHeading } from "../ui";

/** Label + kontrol form. */
function Field({ id, label, hint, children }: { id: string; label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {children}
      {hint && <p className="mt-1 text-[11.5px] text-[#64748B]">{hint}</p>}
    </div>
  );
}

/** Baris tombol Batal / Kirim di bawah form. */
function FormActions({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center justify-end gap-2.5 pt-2">{children}</div>;
}

function ErrorNote({ children }: { children: React.ReactNode }) {
  return (
    <div role="alert" className="flex items-start gap-2 rounded-[12px] bg-[#FEF2F2] px-3 py-2.5 text-[12px] text-[#B91C1C]">
      <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
      <div>{children}</div>
    </div>
  );
}

function SubmitBtn({ busy, disabled, children }: { busy: boolean; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button type="submit" className={`${primaryBtn} inline-flex items-center gap-2`} disabled={busy || disabled}>
      {busy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
      {children}
    </button>
  );
}

/** Menjalankan aksi async dengan status sibuk & pesan error. */
function useAction() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await fn();
    } catch (err) {
      setError(errorText(err));
    } finally {
      setBusy(false);
    }
  };
  return { busy, error, setError, run };
}

const qrisLooksValid = (q: string) => !q.trim() || q.trim().startsWith("000201");

/* ----------------------------------------------------------- hubungkan merchant */

const PROVIDERS: { id: WalletId; ready: boolean; note: string }[] = [
  { id: "shopeepay", ready: true, note: "Login Shopee Partner + OTP" },
  { id: "gopay", ready: false, note: "Segera hadir" },
  { id: "dana", ready: false, note: "Segera hadir" },
  { id: "ovo", ready: false, note: "Segera hadir" },
];

/** Pilihan penyedia merchant. Pembayaran tetap QRIS, jadi pelanggan bisa bayar dari aplikasi apa pun. */
function ProviderPicker({ onPick, onClose }: { onPick: () => void; onClose: () => void }) {
  const [pick, setPick] = useState<WalletId>("shopeepay");
  return (
    <div className="space-y-3.5">
      <div className="grid grid-cols-2 gap-2.5" role="radiogroup" aria-label="Penyedia merchant">
        {PROVIDERS.map((p) => {
          const on = pick === p.id;
          return (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={on}
              disabled={!p.ready}
              onClick={() => setPick(p.id)}
              className={`relative rounded-[14px] border px-3 py-3.5 flex flex-col items-center gap-2 transition-colors ${
                on ? "border-[#2D3FE7] bg-[#EEF1FF]" : "border-[#E2E8F0] hover:bg-[#F8FAFC]"
              } ${p.ready ? "cursor-pointer" : "opacity-55 cursor-not-allowed grayscale"}`}
            >
              <WalletLogo id={p.id} className="h-6" />
              <span className={`text-[11px] font-semibold ${p.ready ? "text-[#64748B]" : "text-[#94A3B8]"}`}>{p.note}</span>
            </button>
          );
        })}
      </div>
      <p className="text-[11.5px] text-[#64748B] leading-relaxed">
        Pelanggan tetap bisa membayar dari GoPay, OVO, DANA, atau mobile banking apa pun lewat QRIS. Pilihan ini hanya menentukan ke mana dana masuk dan dari mana
        pembayaran dideteksi.
      </p>
      <FormActions>
        <button type="button" onClick={onClose} className={softBtn}>
          Batal
        </button>
        <button type="button" onClick={onPick} className={primaryBtn}>
          Lanjut
        </button>
      </FormActions>
    </div>
  );
}

type ConnectStep =
  | { kind: "provider" }
  | { kind: "form" }
  | { kind: "otp"; challengeId: string; phone: string; attemptsLeft?: number }
  | { kind: "select"; verificationId: string; merchants: { id: string; name: string; active: boolean }[] }
  /** verificationId kosong = kesempatan habis, harus mulai ulang. */
  | { kind: "finishing"; verificationId: string; merchantId: string; name: string; attemptsLeft?: number };

/**
 * Hubungkan toko ShopeePay lewat login Shopee Partner + OTP.
 * Password Shopee dan OTP hanya diteruskan ke gateway, tidak disimpan.
 */
export function ConnectMerchantModal({
  api,
  onClose,
  onConnected,
}: {
  api: ConsoleActions;
  onClose: () => void;
  onConnected: (merchantName: string) => Promise<void> | void;
}) {
  const [step, setStep] = useState<ConnectStep>({ kind: "provider" });
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [channel, setChannel] = useState<number>(OTP_CHANNEL.WhatsApp);
  const [qris, setQris] = useState("");
  const [otp, setOtp] = useState("");
  const [pick, setPick] = useState("");
  const { busy, error, setError, run } = useAction();
  const qrisOk = qrisLooksValid(qris);

  /** Tahap akhir login (request terpisah). Bila Shopee lambat, bisa dicoba lagi tanpa OTP baru. */
  const completeLogin = async (verificationId: string, merchantId: string, name: string): Promise<void> => {
    setStep({ kind: "finishing", verificationId, merchantId, name });
    try {
      await finish(await api.otpComplete(verificationId, merchantId, qris.trim()));
    } catch (err) {
      const retryId = err instanceof ConsoleError && typeof err.body["verification_id"] === "string" ? (err.body["verification_id"] as string) : "";
      const attemptsLeft = err instanceof ConsoleError ? (err.body["attempts_left"] as number | undefined) : undefined;
      setStep({ kind: "finishing", verificationId: retryId, merchantId, name, attemptsLeft });
      throw err;
    }
  };

  const finish = async (res: Awaited<ReturnType<ConsoleActions["otpVerify"]>>): Promise<void> => {
    if (res.status === "MERCHANT_SELECTION_NEEDED") {
      setPick(res.merchants[0]?.id ?? "");
      setStep({ kind: "select", verificationId: res.verification_id, merchants: res.merchants });
      return;
    }
    if (res.status === "VERIFIED") return completeLogin(res.verification_id, res.merchant_id, res.merchant_name);
    setPassword("");
    await onConnected(res.merchant.name || "Merchant");
  };

  const subtitle =
    step.kind === "provider"
      ? "Pilih e-wallet tempat tokomu menerima pembayaran"
      : step.kind === "form"
      ? "Langkah 1 dari 2 · Akun Shopee Partner"
      : step.kind === "otp"
        ? `Langkah 2 dari 2 · Kode OTP dikirim ke ${step.phone}`
        : step.kind === "select"
          ? "Pilih merchant yang akan dihubungkan"
          : "OTP diterima · menyelesaikan login Shopee";

  return (
    <Modal onClose={onClose} title={<ModalHeading title={step.kind === "provider" ? "Hubungkan Merchant" : "Hubungkan Merchant ShopeePay"} subtitle={subtitle} />}>
      {step.kind === "provider" && <ProviderPicker onPick={() => setStep({ kind: "form" })} onClose={onClose} />}

      {step.kind === "form" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!phone.trim() || !qrisOk) return;
            void run(async () => {
              const res = await api.otpRequest(phone.trim(), password, channel);
              setOtp("");
              setStep({ kind: "otp", challengeId: res.challenge_id, phone: res.phone });
            });
          }}
          className="space-y-3.5"
        >
          {error && <ErrorNote>{error}</ErrorNote>}
          <div className="grid grid-cols-[1fr_auto] gap-3">
            <Field id="cm-phone" label="Nomor HP Shopee Partner">
              <input
                id="cm-phone"
                required
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0812xxxxxxx"
                className={inputClass}
              />
            </Field>
            <Field id="cm-channel" label="Kirim OTP lewat">
              <select id="cm-channel" value={channel} onChange={(e) => setChannel(Number(e.target.value))} className={`${inputClass} font-semibold`}>
                <option value={OTP_CHANNEL.WhatsApp}>WhatsApp</option>
                <option value={OTP_CHANNEL.SMS}>SMS</option>
              </select>
            </Field>
          </div>
          <Field id="cm-password" label="Password Shopee Partner" hint="Hanya diteruskan ke Shopee untuk meminta OTP, tidak disimpan.">
            <div className="relative">
              <input
                id="cm-password"
                type={showPass ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`${inputClass} pr-10`}
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                aria-label={showPass ? "Sembunyikan password" : "Tampilkan password"}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-[8px] text-[#64748B] hover:bg-[#E2E8F0] flex items-center justify-center cursor-pointer"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </Field>
          <Field id="cm-qris" label="QRIS statis toko (opsional, bisa diatur nanti)">
            <textarea
              id="cm-qris"
              rows={3}
              value={qris}
              onChange={(e) => setQris(e.target.value)}
              placeholder="Tempel kode QRIS statis toko (diawali 000201...)"
              className={`${inputClass} font-mono text-[11.5px]`}
            />
            {!qrisOk && <p className="mt-1 text-[11.5px] text-[#DC2626]">Kode QRIS statis selalu diawali 000201.</p>}
          </Field>
          <FormActions>
            <button type="button" onClick={onClose} className={softBtn}>
              Batal
            </button>
            <SubmitBtn busy={busy} disabled={!phone.trim() || !qrisOk}>
              Kirim Kode OTP
            </SubmitBtn>
          </FormActions>
        </form>
      )}

      {step.kind === "otp" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (otp.length !== 6) return;
            void run(async () => {
              try {
                await finish(await api.otpVerify(step.challengeId, otp, qris.trim()));
              } catch (err) {
                // kode salah: gateway memberi challenge baru untuk mencoba lagi
                if (err instanceof ConsoleError && typeof err.body["challenge_id"] === "string") {
                  setStep({ ...step, challengeId: err.body["challenge_id"] as string, attemptsLeft: err.body["attempts_left"] as number });
                  setOtp("");
                }
                throw err;
              }
            });
          }}
          className="space-y-3.5"
        >
          {error && (
            <ErrorNote>
              {error}
              {step.attemptsLeft !== undefined && <> · sisa {step.attemptsLeft} percobaan</>}
            </ErrorNote>
          )}
          <input
            id="cm-otp"
            autoFocus
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            aria-label="Kode OTP"
            className={`${inputClass} text-center text-[20px] tracking-[0.5em] font-extrabold`}
          />
          <FormActions>
            <button
              type="button"
              onClick={() => {
                setError(null);
                setStep({ kind: "form" });
              }}
              className={softBtn}
            >
              Kirim ulang / ganti nomor
            </button>
            <SubmitBtn busy={busy} disabled={otp.length !== 6}>
              Verifikasi & Hubungkan
            </SubmitBtn>
          </FormActions>
        </form>
      )}

      {step.kind === "finishing" && (
        <div className="space-y-3.5">
          {busy ? (
            <div className="flex items-center gap-3 rounded-[12px] bg-[#F3F6FA] px-3.5 py-3 text-[12.5px] text-[#334155]">
              <Loader2 className="w-4 h-4 animate-spin text-[#2D3FE7] flex-shrink-0" />
              Menghubungkan {step.name} ke Shopee… biasanya beberapa detik.
            </div>
          ) : (
            error && (
              <ErrorNote>
                {error}
                {step.verificationId
                  ? <> · OTP tetap berlaku, coba lagi{step.attemptsLeft !== undefined && <> (sisa {step.attemptsLeft} percobaan)</>}</>
                  : <> · Kesempatan habis, kirim OTP baru.</>}
              </ErrorNote>
            )
          )}
          <FormActions>
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                setError(null);
                setStep({ kind: "form" });
              }}
              className={softBtn}
            >
              Mulai ulang
            </button>
            {step.verificationId && (
              <button
                type="button"
                disabled={busy}
                onClick={() => void run(() => completeLogin(step.verificationId, step.merchantId, step.name))}
                className={`${primaryBtn} inline-flex items-center gap-2`}
              >
                {busy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                Coba lagi
              </button>
            )}
          </FormActions>
        </div>
      )}

      {step.kind === "select" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!pick) return;
            const name = step.merchants.find((m) => m.id === pick)?.name ?? pick;
            void run(() => completeLogin(step.verificationId, pick, name));
          }}
          className="space-y-3"
        >
          {error && <ErrorNote>{error}</ErrorNote>}
          <div className="space-y-2" role="radiogroup" aria-label="Pilih merchant">
            {step.merchants.map((m) => (
              <label
                key={m.id}
                className={`flex items-center justify-between gap-3 rounded-[12px] border px-3.5 py-3 cursor-pointer ${
                  pick === m.id ? "border-[#2D3FE7] bg-[#EEF1FF]" : "border-[#E2E8F0] hover:bg-[#F8FAFC]"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <input type="radio" name="merchant" value={m.id} checked={pick === m.id} onChange={() => setPick(m.id)} />
                  <span className="text-[13px] font-bold text-[#0F172A]">{m.name || m.id}</span>
                </span>
                <span className="text-[11px] text-[#64748B] font-mono">{m.id}</span>
              </label>
            ))}
          </div>
          <FormActions>
            <button type="button" onClick={onClose} className={softBtn}>
              Batal
            </button>
            <SubmitBtn busy={busy} disabled={!pick}>
              Hubungkan
            </SubmitBtn>
          </FormActions>
        </form>
      )}
    </Modal>
  );
}

/* --------------------------------------------------------------- QRIS statis */

export function StaticQrisModal({ merchant, onClose, onSave }: { merchant: Merchant; onClose: () => void; onSave: (qris: string) => Promise<void> }) {
  const [qris, setQris] = useState("");
  const { busy, error, run } = useAction();
  const ok = qris.trim() !== "" && qrisLooksValid(qris);
  return (
    <Modal onClose={onClose} title={<ModalHeading title="QRIS statis toko" subtitle={merchant.name} />}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (ok) void run(() => onSave(qris.trim()));
        }}
        className="space-y-3.5"
      >
        {error && <ErrorNote>{error}</ErrorNote>}
        <Field id="sq-qris" label="Kode QRIS statis" hint="Salin dari QRIS statis tokomu di aplikasi Shopee Partner. QR tagihan dibuat dari kode ini dengan nominal pas.">
          <textarea
            id="sq-qris"
            rows={4}
            autoFocus
            value={qris}
            onChange={(e) => setQris(e.target.value)}
            placeholder="000201010211..."
            className={`${inputClass} font-mono text-[11.5px]`}
          />
        </Field>
        <FormActions>
          <button type="button" onClick={onClose} className={softBtn}>
            Batal
          </button>
          <SubmitBtn busy={busy} disabled={!ok}>
            Simpan
          </SubmitBtn>
        </FormActions>
      </form>
    </Modal>
  );
}

/* --------------------------------------------------------------- aplikasi */

const MODE_INFO: Record<Mode, { label: string; hint: string }> = {
  live: { label: "Live", hint: "Pembayaran sungguhan lewat QRIS merchant. Butuh merchant terhubung + QRIS statis." },
  test: { label: "Test (sandbox)", hint: "QR palsu yang tidak bisa dibayar. Lunas/kedaluwarsa disimulasikan, webhook tetap terkirim." },
};

export function CreateAppModal({
  merchants,
  initialMode = "live",
  onClose,
  onCreate,
}: {
  merchants: Merchant[];
  initialMode?: Mode;
  onClose: () => void;
  onCreate: (name: string, merchantId: string, mode: Mode) => Promise<void>;
}) {
  const [name, setName] = useState("");
  const [mode, setMode] = useState<Mode>(initialMode);
  // live hanya ke merchant yang terhubung; test boleh merchant mana pun milik org,
  // atau "" = merchant sandbox (dibuat otomatis oleh gateway)
  const choicesFor = (m: Mode) => (m === "live" ? merchants.filter((x) => x.status === "connected") : merchants);
  const choices = choicesFor(mode);
  const [merchantId, setMerchantId] = useState(initialMode === "test" ? "" : (choices[0]?.id ?? ""));
  const validMerchant = mode === "test" ? merchantId === "" || choices.some((m) => m.id === merchantId) : choices.some((m) => m.id === merchantId);
  const { busy, error, run } = useAction();
  const pickMode = (m: Mode) => {
    setMode(m);
    if (m === "test") setMerchantId("");
    else if (!choicesFor(m).some((x) => x.id === merchantId)) setMerchantId(choicesFor(m)[0]?.id ?? "");
  };
  return (
    <Modal onClose={onClose} title={<ModalHeading title="Buat API Key" subtitle="Satu merchant bisa dipakai banyak aplikasi atau proyek." />}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (name.trim() && validMerchant) void run(() => onCreate(name.trim(), merchantId, mode));
        }}
        className="space-y-3.5"
      >
        {error && <ErrorNote>{error}</ErrorNote>}
        <div role="radiogroup" aria-label="Mode" className="grid grid-cols-2 gap-2">
          {(["live", "test"] as const).map((m) => (
            <label
              key={m}
              className={`rounded-[12px] border px-3 py-2.5 cursor-pointer ${mode === m ? "border-[#2D3FE7] bg-[#EEF1FF]" : "border-[#E2E8F0] hover:bg-[#F8FAFC]"}`}
            >
              <span className="flex items-center gap-2 text-[12.5px] font-bold text-[#0F172A]">
                <input type="radio" name="mode" checked={mode === m} onChange={() => pickMode(m)} />
                {MODE_INFO[m].label}
              </span>
              <span className="block text-[11px] text-[#64748B] mt-1 leading-snug">{MODE_INFO[m].hint}</span>
            </label>
          ))}
        </div>
        <Field id="ca-name" label="Nama aplikasi / proyek">
          <input
            id="ca-name"
            required
            maxLength={60}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={mode === "test" ? "cth. Booking Lapangan (sandbox)" : "cth. Booking Lapangan"}
            className={inputClass}
          />
        </Field>
        <Field id="ca-merchant" label={mode === "test" ? "Merchant (untuk nama & tema checkout)" : "Merchant penerima pembayaran"}>
          {mode === "test" || choices.length ? (
            <select id="ca-merchant" value={merchantId} onChange={(e) => setMerchantId(e.target.value)} className={`${inputClass} font-semibold`}>
              {mode === "test" && <option value="">Sandbox (tanpa merchant)</option>}
              {choices.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          ) : (
            <p className="text-[12px] text-[#92400E] bg-[#FEF3C7] rounded-[12px] px-3 py-2.5">
              Belum ada merchant yang terhubung. Hubungkan merchant dulu, atau pilih mode Test.
            </p>
          )}
        </Field>
        <p className="text-[11.5px] text-[#64748B]">
          Secret key hanya ditampilkan sekali setelah dibuat{mode === "test" ? " (awalan pgk_test_)" : ""}. Client key bisa dilihat lagi kapan saja.
        </p>
        <FormActions>
          <button type="button" onClick={onClose} className={softBtn}>
            Batal
          </button>
          <SubmitBtn busy={busy} disabled={!name.trim() || !validMerchant}>
            Buat Key
          </SubmitBtn>
        </FormActions>
      </form>
    </Modal>
  );
}

/* --------------------------------------------------------------- tagihan uji */

/** Buat tagihan uji dari aplikasi test, lalu simulasikan lunas / kedaluwarsa. */
export function TestInvoiceModal({
  apps,
  onClose,
  onCreate,
  onSimulate,
  onCreateTestApp,
}: {
  apps: AppItem[];
  onClose: () => void;
  onCreate: (appId: string, amount: number) => Promise<TestInvoice>;
  onSimulate: (appId: string, invoiceId: string, status: "paid" | "expired") => Promise<string>;
  onCreateTestApp: () => void;
}) {
  const [appId, setAppId] = useState(apps[0]?.id ?? "");
  const [amount, setAmount] = useState("10000");
  const [created, setCreated] = useState<TestInvoice | null>(null);
  const { busy, error, run } = useAction();
  const value = Number(amount.replace(/\D/g, ""));
  const valid = !!appId && value >= 1 && value <= 100_000_000;

  if (!apps.length) {
    return (
      <Modal onClose={onClose} title={<ModalHeading title="Buat tagihan uji" subtitle="Butuh aplikasi mode test." />}>
        <p className="text-[12.5px] text-[#334155] leading-relaxed">
          Tagihan uji dibuat dari aplikasi <strong>mode test</strong>: QR-nya palsu (tidak bisa dibayar), dan pembayaran disimulasikan dari console atau API.
          Webhook tetap terkirim, jadi integrasimu bisa diuji tanpa uang sungguhan.
        </p>
        <FormActions>
          <button type="button" onClick={onClose} className={softBtn}>
            Nanti saja
          </button>
          <button type="button" onClick={onCreateTestApp} className={primaryBtn}>
            Buat aplikasi test
          </button>
        </FormActions>
      </Modal>
    );
  }

  if (created) {
    const pending = created.status === "pending";
    return (
      <Modal onClose={onClose} title={<ModalHeading title={`Tagihan uji ${created.order_id}`} subtitle={`${rupiah(created.amount)} · mode test`} />}>
        {error && <ErrorNote>{error}</ErrorNote>}
        <div className="flex flex-col sm:flex-row items-center gap-4 rounded-[16px] bg-[#F3F6FA] p-4 mt-1">
          {created.qris_image_base64 && <img src={created.qris_image_base64} alt="QR tagihan uji" className="w-[132px] h-[132px] rounded-[10px] bg-white p-1.5" />}
          <div className="text-[12.5px] text-[#334155] space-y-1.5">
            <div>
              Status:{" "}
              <strong className={pending ? "text-[#D97706]" : created.status === "paid" ? "text-[#16A34A]" : "text-[#64748B]"}>
                {pending ? "Menunggu" : created.status === "paid" ? "Lunas (simulasi)" : "Kedaluwarsa"}
              </strong>
            </div>
            <div className="text-[11.5px] text-[#64748B]">QR ini palsu dan aman discan: tidak ada uang yang berpindah.</div>
            {created.redirect_url && (
              <a href={created.redirect_url} target="_blank" rel="noreferrer" className="inline-block text-[12px] font-bold text-[#2D3FE7] hover:underline">
                Buka halaman bayar ↗
              </a>
            )}
          </div>
        </div>
        <FormActions>
          {pending ? (
            <>
              <button
                type="button"
                disabled={busy}
                className={softBtn}
                onClick={() =>
                  void run(async () => setCreated({ ...created, status: (await onSimulate(appId, created.id, "expired")) as TestInvoice["status"] }))
                }
              >
                Simulasikan kedaluwarsa
              </button>
              <button
                type="button"
                disabled={busy}
                className={`${primaryBtn} inline-flex items-center gap-2`}
                onClick={() => void run(async () => setCreated({ ...created, status: (await onSimulate(appId, created.id, "paid")) as TestInvoice["status"] }))}
              >
                {busy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                Simulasikan lunas
              </button>
            </>
          ) : (
            <>
              <button type="button" className={softBtn} onClick={() => setCreated(null)}>
                Buat lagi
              </button>
              <button type="button" className={primaryBtn} onClick={onClose}>
                Selesai
              </button>
            </>
          )}
        </FormActions>
      </Modal>
    );
  }

  return (
    <Modal onClose={onClose} title={<ModalHeading title="Buat tagihan uji" subtitle="QR palsu, pembayaran disimulasikan. Webhook tetap terkirim." />}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (valid) void run(async () => setCreated(await onCreate(appId, value)));
        }}
        className="space-y-3.5"
      >
        {error && <ErrorNote>{error}</ErrorNote>}
        <Field id="ti-app" label="Aplikasi test">
          <select id="ti-app" value={appId} onChange={(e) => setAppId(e.target.value)} className={`${inputClass} font-semibold`}>
            {apps.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
        </Field>
        <Field id="ti-amount" label="Nominal (Rp)">
          <input
            id="ti-amount"
            inputMode="numeric"
            value={value ? value.toLocaleString("id-ID") : ""}
            onChange={(e) => setAmount(e.target.value)}
            className={`${inputClass} font-semibold`}
          />
        </Field>
        <FormActions>
          <button type="button" onClick={onClose} className={softBtn}>
            Batal
          </button>
          <SubmitBtn busy={busy} disabled={!valid}>
            Buat tagihan
          </SubmitBtn>
        </FormActions>
      </form>
    </Modal>
  );
}

export function EditAppModal({
  app,
  merchantName,
  onClose,
  onSave,
  onTestWebhook,
}: {
  app: AppItem;
  merchantName: string;
  onClose: () => void;
  onSave: (patch: { name: string; webhookUrl: string | null }) => Promise<void>;
  onTestWebhook: () => Promise<string>;
}) {
  const [name, setName] = useState(app.name);
  const [webhook, setWebhook] = useState(app.webhookUrl ?? "");
  const [testNote, setTestNote] = useState<string | null>(null);
  const { busy, error, run } = useAction();
  const webhookOk = !webhook.trim() || /^https:\/\/\S+$/.test(webhook.trim());
  const valid = !!name.trim() && webhookOk;
  const savedWebhook = !!app.webhookUrl && webhook.trim() === app.webhookUrl;
  return (
    <Modal onClose={onClose} title={<ModalHeading title="Edit Aplikasi" subtitle={merchantName} />}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (valid) void run(() => onSave({ name: name.trim(), webhookUrl: webhook.trim() || null }));
        }}
        className="space-y-3.5"
      >
        {error && <ErrorNote>{error}</ErrorNote>}
        <Field id="ea-name" label="Nama aplikasi">
          <input id="ea-name" required maxLength={60} value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
        </Field>
        <Field id="ea-webhook" label="URL webhook (opsional)" hint="Gateway mengirim invoice.paid / invoice.expired ke URL ini, ditandatangani dengan secret webhook.">
          <input
            id="ea-webhook"
            type="url"
            value={webhook}
            onChange={(e) => setWebhook(e.target.value)}
            placeholder="https://tokokamu.id/api/webhooks/crave-pay"
            className={inputClass}
          />
          {!webhookOk && <p className="mt-1 text-[11.5px] text-[#DC2626]">URL webhook harus diawali https://</p>}
        </Field>
        {savedWebhook && (
          <div className="flex items-center justify-between gap-3 rounded-[12px] bg-[#F3F6FA] px-3 py-2">
            <span className="text-[11.5px] text-[#334155]">{testNote ?? "Kirim event ping untuk menguji URL webhook."}</span>
            <button
              type="button"
              className={`${softBtn} !py-1.5 !text-[11.5px] flex-shrink-0`}
              onClick={() => {
                setTestNote("Mengirim ping…");
                onTestWebhook().then(setTestNote, (err) => setTestNote(errorText(err)));
              }}
            >
              Kirim ping
            </button>
          </div>
        )}
        <FormActions>
          <button type="button" onClick={onClose} className={softBtn}>
            Batal
          </button>
          <SubmitBtn busy={busy} disabled={!valid}>
            Simpan
          </SubmitBtn>
        </FormActions>
      </form>
    </Modal>
  );
}

const KEY_ACTION_COPY: Record<KeyAction, { title: string; body: string; confirm: string }> = {
  rollSecret: {
    title: "Ganti secret key?",
    body: "Secret key lama langsung berhenti berlaku. Server yang masih memakainya akan gagal membuat tagihan sampai env-nya diganti dengan key baru.",
    confirm: "Ganti secret key",
  },
  rollClient: {
    title: "Ganti client key?",
    body: "Popup checkout di situs yang masih memakai client key lama akan berhenti bekerja sampai kodenya diperbarui.",
    confirm: "Ganti client key",
  },
  delete: {
    title: "Hapus aplikasi?",
    body: "Secret key, client key, dan webhook aplikasi ini langsung dicabut. Riwayat transaksinya tetap tersimpan.",
    confirm: "Hapus aplikasi",
  },
};

/** Konfirmasi aksi berisiko. Hapus wajib mengetik nama aplikasi. */
export function KeyActionModal({ kind, app, onClose, onConfirm }: { kind: KeyAction; app: AppItem; onClose: () => void; onConfirm: () => Promise<void> }) {
  const copy = KEY_ACTION_COPY[kind];
  const [typed, setTyped] = useState("");
  const { busy, error, run } = useAction();
  const needsName = kind === "delete";
  const ok = !needsName || typed.trim() === app.name;
  const dangerBtn =
    "px-4 py-2 rounded-[12px] bg-[#DC2626] text-white text-[12.5px] font-bold hover:bg-[#B91C1C] transition-colors cursor-pointer shadow-sm disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2";
  return (
    <Modal onClose={onClose} title={<ModalHeading title={copy.title} subtitle={app.name} />}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (ok) void run(onConfirm);
        }}
        className="space-y-3.5"
      >
        {error && <ErrorNote>{error}</ErrorNote>}
        <p className="text-[12.5px] text-[#334155] leading-relaxed">{copy.body}</p>
        {needsName && (
          <Field id="ka-confirm" label={`Ketik "${app.name}" untuk konfirmasi`}>
            <input id="ka-confirm" autoFocus autoComplete="off" value={typed} onChange={(e) => setTyped(e.target.value)} className={inputClass} />
          </Field>
        )}
        <FormActions>
          <button type="button" onClick={onClose} className={softBtn}>
            Batal
          </button>
          {kind === "delete" ? (
            <button type="submit" className={dangerBtn} disabled={!ok || busy}>
              {busy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {copy.confirm}
            </button>
          ) : (
            <SubmitBtn busy={busy} disabled={!ok}>
              {copy.confirm}
            </SubmitBtn>
          )}
        </FormActions>
      </form>
    </Modal>
  );
}

/* --------------------------------------------------------------- aksi merchant */

const MERCHANT_ACTION_COPY: Record<MerchantAction, { title: string; body: (apps: number) => string; confirm: string }> = {
  disconnect: {
    title: "Logout merchant dari Shopee?",
    body: (apps) =>
      `Sesi Shopee dihapus dari gateway. ${apps ? `${apps} aplikasi yang memakai merchant ini tidak bisa membuat tagihan baru` : "Tagihan baru tidak bisa dibuat"} sampai merchant login ulang lewat OTP. API key dan QRIS statis tetap tersimpan.`,
    confirm: "Logout",
  },
  release: {
    title: "Hapus merchant dari organisasi?",
    body: (apps) =>
      apps
        ? `Merchant ini masih dipakai ${apps} aplikasi. Hapus dulu aplikasinya di tab API Key, lalu coba lagi.`
        : "Sesi Shopee dihapus dan merchant hilang dari daftar. Riwayat transaksi tetap tersimpan. Merchant bisa dihubungkan lagi kapan saja lewat OTP.",
    confirm: "Hapus merchant",
  },
};

/** Konfirmasi logout / hapus merchant. Hapus wajib mengetik nama merchant. */
export function MerchantActionModal({
  kind,
  merchant,
  appCount,
  onClose,
  onConfirm,
}: {
  kind: MerchantAction;
  merchant: Merchant;
  appCount: number;
  onClose: () => void;
  onConfirm: () => Promise<void>;
}) {
  const copy = MERCHANT_ACTION_COPY[kind];
  const [typed, setTyped] = useState("");
  const { busy, error, run } = useAction();
  const blocked = kind === "release" && appCount > 0;
  const ok = !blocked && (kind !== "release" || typed.trim() === merchant.name);
  const dangerBtn =
    "px-4 py-2 rounded-[12px] bg-[#DC2626] text-white text-[12.5px] font-bold hover:bg-[#B91C1C] transition-colors cursor-pointer shadow-sm disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2";
  return (
    <Modal onClose={onClose} title={<ModalHeading title={copy.title} subtitle={merchant.name} />}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (ok) void run(onConfirm);
        }}
        className="space-y-3.5"
      >
        {error && <ErrorNote>{error}</ErrorNote>}
        <p className="text-[12.5px] text-[#334155] leading-relaxed">{copy.body(appCount)}</p>
        {kind === "release" && !blocked && (
          <Field id="ma-confirm" label={`Ketik "${merchant.name}" untuk konfirmasi`}>
            <input id="ma-confirm" autoFocus autoComplete="off" value={typed} onChange={(e) => setTyped(e.target.value)} className={inputClass} />
          </Field>
        )}
        <FormActions>
          <button type="button" onClick={onClose} className={softBtn}>
            {blocked ? "Tutup" : "Batal"}
          </button>
          {!blocked && (
            <button type="submit" className={dangerBtn} disabled={!ok || busy}>
              {busy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {copy.confirm}
            </button>
          )}
        </FormActions>
      </form>
    </Modal>
  );
}

/* --------------------------------------------------------------- anggota tim */

export function InviteMemberModal({
  roles,
  onClose,
  onInvite,
}: {
  roles: MemberRole[];
  onClose: () => void;
  onInvite: (email: string, role: MemberRole) => Promise<void>;
}) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<MemberRole>(roles.includes("developer") ? "developer" : roles[0]!);
  const { busy, error, run } = useAction();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  return (
    <Modal onClose={onClose} title={<ModalHeading title="Undang anggota tim" subtitle="Link undangan sekali pakai dikirim ke email ini." />}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (valid) void run(() => onInvite(email.trim().toLowerCase(), role));
        }}
        className="space-y-3.5"
      >
        {error && <ErrorNote>{error}</ErrorNote>}
        <Field id="im-email" label="Email">
          <input
            id="im-email"
            type="email"
            required
            autoFocus
            autoComplete="off"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@perusahaan.id"
            className={inputClass}
          />
        </Field>
        <div role="radiogroup" aria-label="Peran" className="space-y-2">
          <span className={labelClass}>Peran</span>
          {roles.map((r) => (
            <label
              key={r}
              className={`flex items-start gap-2.5 rounded-[12px] border px-3.5 py-2.5 cursor-pointer ${
                role === r ? "border-[#2D3FE7] bg-[#EEF1FF]" : "border-[#E2E8F0] hover:bg-[#F8FAFC]"
              }`}
            >
              <input type="radio" name="role" className="mt-1" checked={role === r} onChange={() => setRole(r)} />
              <span>
                <span className="block text-[12.5px] font-bold text-[#0F172A]">{ROLE_INFO[r].label}</span>
                <span className="block text-[11.5px] text-[#64748B]">{ROLE_INFO[r].hint}</span>
              </span>
            </label>
          ))}
        </div>
        <FormActions>
          <button type="button" onClick={onClose} className={softBtn}>
            Batal
          </button>
          <SubmitBtn busy={busy} disabled={!valid}>
            Kirim undangan
          </SubmitBtn>
        </FormActions>
      </form>
    </Modal>
  );
}

/** Konfirmasi keluarkan anggota / keluar dari organisasi. */
export function MemberActionModal({
  kind,
  member,
  orgName,
  onClose,
  onConfirm,
}: {
  kind: MemberAction;
  member: Member;
  orgName: string;
  onClose: () => void;
  onConfirm: () => Promise<void>;
}) {
  const { busy, error, run } = useAction();
  const leave = kind === "leave";
  const dangerBtn =
    "px-4 py-2 rounded-[12px] bg-[#DC2626] text-white text-[12.5px] font-bold hover:bg-[#B91C1C] transition-colors cursor-pointer shadow-sm disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2";
  return (
    <Modal onClose={onClose} title={<ModalHeading title={leave ? `Keluar dari ${orgName}?` : "Keluarkan anggota?"} subtitle={member.email} />}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void run(onConfirm);
        }}
        className="space-y-3.5"
      >
        {error && <ErrorNote>{error}</ErrorNote>}
        <p className="text-[12.5px] text-[#334155] leading-relaxed">
          {leave
            ? "Kamu langsung kehilangan akses ke merchant, API key, dan transaksi organisasi ini. Untuk kembali, minta owner atau admin mengundangmu lagi."
            : "Anggota ini langsung kehilangan akses ke console organisasi. API key yang sudah dibuat tetap berjalan."}
        </p>
        <FormActions>
          <button type="button" onClick={onClose} className={softBtn}>
            Batal
          </button>
          <button type="submit" className={dangerBtn} disabled={busy}>
            {busy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            {leave ? "Keluar" : "Keluarkan"}
          </button>
        </FormActions>
      </form>
    </Modal>
  );
}

/* --------------------------------------------------------------- permintaan akses */

/** Setujui permintaan akses: buat organisasi baru milik pemohon dan undang sebagai owner. */
export function ApproveAccessModal({
  request,
  onClose,
  onApprove,
}: {
  request: AccessRequest;
  onClose: () => void;
  onApprove: (orgName: string) => Promise<void>;
}) {
  const [orgName, setOrgName] = useState(request.company || request.name);
  const { busy, error, run } = useAction();
  const valid = orgName.trim().length >= 2 && orgName.trim().length <= 80;
  return (
    <Modal onClose={onClose} title={<ModalHeading title="Setujui permintaan akses" subtitle={request.email} />}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (valid) void run(() => onApprove(orgName.trim()));
        }}
        className="space-y-3.5"
      >
        {error && <ErrorNote>{error}</ErrorNote>}
        <Field id="aa-org" label="Nama organisasi baru" hint="Pemohon menjadi owner organisasi ini dan tidak bisa melihat merchant organisasimu.">
          <input id="aa-org" autoFocus maxLength={80} value={orgName} onChange={(e) => setOrgName(e.target.value)} className={inputClass} />
        </Field>
        <p className="text-[12px] text-[#334155] bg-[#F3F6FA] rounded-[12px] px-3 py-2.5 leading-relaxed">
          Email undangan dikirim ke <strong>{request.email}</strong> untuk membuat password. Setelah masuk, pemohon bisa menghubungkan merchant ShopeePay dan membuat API key sendiri.
        </p>
        <FormActions>
          <button type="button" onClick={onClose} className={softBtn}>
            Batal
          </button>
          <SubmitBtn busy={busy} disabled={!valid}>
            Setujui &amp; kirim undangan
          </SubmitBtn>
        </FormActions>
      </form>
    </Modal>
  );
}

export function RejectAccessModal({ request, onClose, onReject }: { request: AccessRequest; onClose: () => void; onReject: () => Promise<void> }) {
  const { busy, error, run } = useAction();
  return (
    <Modal onClose={onClose} title={<ModalHeading title="Tolak permintaan akses?" subtitle={request.email} />}>
      {error && <ErrorNote>{error}</ErrorNote>}
      <p className="text-[12.5px] text-[#334155] leading-relaxed">
        Permintaan dipindahkan ke riwayat "Ditolak". Tidak ada email yang dikirim ke pemohon; kalau perlu, balas lewat email atau WhatsApp-nya.
      </p>
      <FormActions>
        <button type="button" onClick={onClose} className={softBtn}>
          Batal
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => void run(onReject)}
          className="px-4 py-2 rounded-[12px] bg-[#DC2626] text-white text-[12.5px] font-bold hover:bg-[#B91C1C] transition-colors cursor-pointer shadow-sm disabled:opacity-50 inline-flex items-center gap-2"
        >
          {busy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
          Tolak
        </button>
      </FormActions>
    </Modal>
  );
}

/* --------------------------------------------------------------- organisasi */

/** Buat organisasi baru; setelah berhasil console pindah ke organisasi itu. */
export function CreateOrgModal({ onClose, onCreate }: { onClose: () => void; onCreate: (name: string) => Promise<void> }) {
  const [name, setName] = useState("");
  const { busy, error, run } = useAction();
  const valid = name.trim().length >= 2 && name.trim().length <= 80;
  return (
    <Modal onClose={onClose} title={<ModalHeading title="Buat organisasi" subtitle="Pisahkan usaha atau klien yang berbeda; kamu jadi owner-nya." />}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (valid) void run(() => onCreate(name.trim()));
        }}
        className="space-y-3.5"
      >
        {error && <ErrorNote>{error}</ErrorNote>}
        <Field id="co-name" label="Nama organisasi" hint="Merchant, API key, tim, dan transaksi tiap organisasi terpisah.">
          <input id="co-name" autoFocus maxLength={80} value={name} onChange={(e) => setName(e.target.value)} placeholder="cth. Toko Budi" className={inputClass} />
        </Field>
        <FormActions>
          <button type="button" onClick={onClose} className={softBtn}>
            Batal
          </button>
          <SubmitBtn busy={busy} disabled={!valid}>
            Buat organisasi
          </SubmitBtn>
        </FormActions>
      </form>
    </Modal>
  );
}
