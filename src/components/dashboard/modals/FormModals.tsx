import React, { useState } from "react";
import { organization, rupiah, type AppItem, type Merchant, type Mode } from "../../../lib/data";
import type { KeyAction } from "../constants";
import { inputClass, labelClass, primaryBtn, softBtn } from "../styles";
import { Modal, ModalHeading } from "../ui";

/** Label + kontrol form. */
function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {children}
    </div>
  );
}

/** Baris tombol Batal / Kirim di bawah form. */
function FormActions({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center justify-end gap-2.5 pt-2">{children}</div>;
}

export function ConnectMerchantModal({
  onClose,
  onConnected,
  avatarFor,
  count,
}: {
  onClose: () => void;
  onConnected: (m: Merchant) => void;
  avatarFor: (n: number) => Merchant["avatarType"];
  count: number;
}) {
  const [step, setStep] = useState<"form" | "otp">("form");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [channel, setChannel] = useState<"WhatsApp" | "SMS">("WhatsApp");
  const [qris, setQris] = useState("");
  const [otp, setOtp] = useState("");
  const qrisOk = !qris.trim() || qris.trim().startsWith("000201");

  return (
    <Modal
      onClose={onClose}
      title={
        <ModalHeading
          title="Hubungkan Merchant"
          subtitle={step === "form" ? "Langkah 1 dari 2 · Akun Shopee Partner" : "Langkah 2 dari 2 · Kode OTP"}
        />
      }
    >
      {step === "form" ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!name.trim() || !phone.trim() || !qrisOk) return;
            setStep("otp");
          }}
          className="space-y-3.5"
        >
          <Field id="cm-name" label="Nama toko">
            <input id="cm-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="cth. Kopi Senja Cihampelas" className={inputClass} />
          </Field>
          <div className="grid grid-cols-[1fr_auto] gap-3">
            <Field id="cm-phone" label="Nomor HP Shopee Partner">
              <input
                id="cm-phone"
                required
                type="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0812xxxxxxx"
                className={inputClass}
              />
            </Field>
            <Field id="cm-channel" label="Kirim lewat">
              <select id="cm-channel" value={channel} onChange={(e) => setChannel(e.target.value as "WhatsApp" | "SMS")} className={`${inputClass} font-semibold`}>
                <option value="WhatsApp">WhatsApp</option>
                <option value="SMS">SMS</option>
              </select>
            </Field>
          </div>
          <Field id="cm-qris" label="QRIS statis toko (bisa diatur nanti)">
            <textarea
              id="cm-qris"
              rows={3}
              value={qris}
              onChange={(e) => setQris(e.target.value)}
              placeholder="Tempel kode QRIS statis toko di sini (diawali 000201...)"
              className={`${inputClass} font-mono text-[11.5px]`}
            />
            {!qrisOk && <p className="mt-1 text-[11.5px] text-[#DC2626]">Kode QRIS statis selalu diawali 000201.</p>}
          </Field>
          <FormActions>
            <button type="button" onClick={onClose} className={softBtn}>
              Batal
            </button>
            <button type="submit" className={primaryBtn} disabled={!name.trim() || !phone.trim() || !qrisOk}>
              Kirim Kode OTP
            </button>
          </FormActions>
        </form>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (otp.length !== 6) return;
            onConnected({
              id: `mch_demo_${Date.now().toString(36)}`,
              name: name.trim(),
              handle: `@${name.trim().toLowerCase().replace(/[^a-z0-9]+/g, ".")}`,
              ownerName: organization.owner.name,
              email: organization.owner.email,
              phone: phone.trim(),
              storeId: String(22421000 + count * 7),
              avatarType: avatarFor(count),
              status: "connected",
              qrisSet: !!qris.trim(),
              segment: "Live",
              connectedAt: new Date().toISOString(),
            });
          }}
          className="space-y-3.5"
        >
          <p className="text-[12.5px] text-[#334155]">
            Kode 6 digit dikirim lewat {channel} ke <b>{phone}</b>.
          </p>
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
          <p className="text-[11.5px] text-[#92400E] bg-[#FEF3C7] rounded-[12px] px-3 py-2">Mode demo: OTP tidak benar-benar dikirim. Masukkan 6 angka apa saja.</p>
          <FormActions>
            <button type="button" onClick={() => setStep("form")} className={softBtn}>
              Ganti nomor
            </button>
            <button type="submit" className={primaryBtn} disabled={otp.length !== 6}>
              Verifikasi & Hubungkan
            </button>
          </FormActions>
        </form>
      )}
    </Modal>
  );
}

export function TestInvoiceModal({
  apps,
  onClose,
  onCreate,
}: {
  apps: AppItem[];
  onClose: () => void;
  onCreate: (appId: string, amount: number) => void;
}) {
  const [appId, setAppId] = useState(apps[0]?.id ?? "");
  const [amount, setAmount] = useState("10000");
  const value = Number(amount);
  const valid = Number.isInteger(value) && value >= 1 && value <= 100_000_000 && !!appId;
  return (
    <Modal onClose={onClose} title={<ModalHeading title="Buat Tagihan Uji" subtitle="Mode test: tidak ada uang sungguhan yang berpindah." />}>
      {apps.length === 0 ? (
        <p className="text-[12.5px] text-[#64748B]">Belum ada aplikasi mode test. Buat dulu di menu API Key.</p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (valid) onCreate(appId, value);
          }}
          className="space-y-3.5"
        >
          <Field id="ti-app" label="Aplikasi">
            <select id="ti-app" value={appId} onChange={(e) => setAppId(e.target.value)} className={`${inputClass} font-semibold`}>
              {apps.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </select>
          </Field>
          <Field id="ti-amount" label="Nominal (Rp)">
            <input id="ti-amount" inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))} className={inputClass} />
            <p className="mt-1 text-[11.5px] text-[#64748B]">{valid ? rupiah(value) : "Nominal 1 sampai 100.000.000"}</p>
          </Field>
          <FormActions>
            <button type="button" onClick={onClose} className={softBtn}>
              Batal
            </button>
            <button type="submit" className={primaryBtn} disabled={!valid}>
              Buat Tagihan
            </button>
          </FormActions>
        </form>
      )}
    </Modal>
  );
}

export function EditAppModal({
  app,
  merchantName,
  onClose,
  onSave,
}: {
  app: AppItem;
  merchantName: string;
  onClose: () => void;
  onSave: (patch: { name: string; webhookUrl: string | null }) => void;
}) {
  const [name, setName] = useState(app.name);
  const [webhook, setWebhook] = useState(app.webhookUrl ?? "");
  const webhookOk = !webhook.trim() || /^https:\/\/\S+$/.test(webhook.trim());
  const valid = !!name.trim() && webhookOk;
  return (
    <Modal onClose={onClose} title={<ModalHeading title="Edit Aplikasi" subtitle={`${merchantName} · mode ${app.mode === "live" ? "live" : "test"}`} />}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (valid) onSave({ name: name.trim(), webhookUrl: webhook.trim() || null });
        }}
        className="space-y-3.5"
      >
        <Field id="ea-name" label="Nama aplikasi">
          <input id="ea-name" required value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
        </Field>
        <Field id="ea-webhook" label="URL webhook (opsional)">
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
        <p className="text-[11.5px] text-[#64748B]">Mode dan merchant tidak bisa diubah. Buat aplikasi baru kalau perlu mode atau merchant lain.</p>
        <FormActions>
          <button type="button" onClick={onClose} className={softBtn}>
            Batal
          </button>
          <button type="submit" className={primaryBtn} disabled={!valid}>
            Simpan
          </button>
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
    body: "Secret key dan client key aplikasi ini langsung dicabut. Riwayat transaksinya tetap tersimpan.",
    confirm: "Hapus aplikasi",
  },
};

/** Konfirmasi aksi berisiko. Hapus wajib mengetik nama aplikasi. */
export function KeyActionModal({ kind, app, onClose, onConfirm }: { kind: KeyAction; app: AppItem; onClose: () => void; onConfirm: () => void }) {
  const copy = KEY_ACTION_COPY[kind];
  const [typed, setTyped] = useState("");
  const needsName = kind === "delete";
  const ok = !needsName || typed.trim() === app.name;
  const dangerBtn =
    "px-4 py-2 rounded-[12px] bg-[#DC2626] text-white text-[12.5px] font-bold hover:bg-[#B91C1C] transition-colors cursor-pointer shadow-sm disabled:opacity-50 disabled:cursor-not-allowed";
  return (
    <Modal onClose={onClose} title={<ModalHeading title={copy.title} subtitle={app.name} />}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (ok) onConfirm();
        }}
        className="space-y-3.5"
      >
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
          <button type="submit" className={kind === "delete" ? dangerBtn : primaryBtn} disabled={!ok}>
            {copy.confirm}
          </button>
        </FormActions>
      </form>
    </Modal>
  );
}

export function CreateAppModal({
  merchants,
  onClose,
  onCreate,
}: {
  merchants: Merchant[];
  onClose: () => void;
  onCreate: (name: string, merchantId: string, mode: Mode) => void;
}) {
  const [name, setName] = useState("");
  const [merchantId, setMerchantId] = useState(merchants[0]?.id ?? "");
  const [mode, setMode] = useState<Mode>("test");
  return (
    <Modal onClose={onClose} title={<ModalHeading title="Buat API Key" subtitle="Satu aplikasi menagih lewat satu merchant." />}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (name.trim() && merchantId) onCreate(name.trim(), merchantId, mode);
        }}
        className="space-y-3.5"
      >
        <Field id="ca-name" label="Nama aplikasi">
          <input id="ca-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="cth. Booking Lapangan" className={inputClass} />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field id="ca-merchant" label="Merchant">
            <select id="ca-merchant" value={merchantId} onChange={(e) => setMerchantId(e.target.value)} className={`${inputClass} font-semibold`}>
              {merchants.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </Field>
          <Field id="ca-mode" label="Mode">
            <select id="ca-mode" value={mode} onChange={(e) => setMode(e.target.value as Mode)} className={`${inputClass} font-semibold`}>
              <option value="test">Test</option>
              <option value="live">Live</option>
            </select>
          </Field>
        </div>
        <p className="text-[11.5px] text-[#64748B]">Mulai dengan mode test, lalu buat key live setelah alur bayarnya berjalan.</p>
        <FormActions>
          <button type="button" onClick={onClose} className={softBtn}>
            Batal
          </button>
          <button type="submit" className={primaryBtn} disabled={!name.trim() || !merchantId}>
            Buat Key
          </button>
        </FormActions>
      </form>
    </Modal>
  );
}
