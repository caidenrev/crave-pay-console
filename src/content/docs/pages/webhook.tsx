import { DocsHeading } from "../../../components/docs/DocsHeading";
import { DocsCallout } from "../../../components/docs/DocsCallout";
import { DocsCodeTabs, DocsCodeBlock } from "../../../components/docs/DocsCodeTabs";

export const WebhookDoc = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h1 className="text-[30px] sm:text-[38px] font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.2]">
          Webhook & Verifikasi Tanda Tangan
        </h1>
        <p className="text-[16px] sm:text-[17px] text-[#475569] leading-relaxed">
          Terima notifikasi real-time saat tagihan lunas atau kedaluwarsa. Lindungi endpoint aplikasimu dengan verifikasi tanda tangan kriptografis HMAC-SHA256.
        </p>
      </div>

      <DocsHeading id="konfigurasi-url" level={2}>
        Konfigurasi URL Webhook
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Atur URL webhook di menu <strong>Aplikasi → Pengaturan Webhook</strong> di dashboard console.
      </p>
      <ul className="list-disc pl-6 space-y-1.5 text-[14px] text-[#475569]">
        <li>URL wajib diawali protokol <strong>https://</strong> ke alamat domain publik.</li>
        <li>Alamat <code className="font-mono text-[12.5px]">localhost</code>, IP privat (127.0.0.1, 192.168.x.x, 10.x.x.x), atau port tidak standar akan ditolak demi keamanan.</li>
        <li>Untuk pengujian di komputer lokal, gunakan reverse proxy tunnel seperti <em>ngrok</em> atau <em>Cloudflare Tunnel</em> untuk mendapatkan URL HTTPS publik.</li>
      </ul>

      <DocsHeading id="jenis-event" level={2}>
        Jenis Event Webhook
      </DocsHeading>
      <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] my-3 shadow-sm">
        <table className="w-full text-left border-collapse text-[13px]">
          <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#64748B]">
            <tr>
              <th className="py-3 px-4 font-semibold">Tipe Event</th>
              <th className="py-3 px-4 font-semibold">Kapan Dikirimkan?</th>
              <th className="py-3 px-4 font-semibold">Tindakan Aplikasi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0] text-[#475569]">
            <tr>
              <td className="py-3 px-4 font-mono font-bold text-[#16325B]">invoice.paid</td>
              <td className="py-3 px-4">Mutasi pembayaran cocok dengan tagihan.</td>
              <td className="py-3 px-4">Tandai pesanan lunas, kirim barang/tiket, kurangi stok.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-mono font-bold text-slate-500">invoice.expired</td>
              <td className="py-3 px-4">Batas waktu tagihan habis tanpa ada pembayaran.</td>
              <td className="py-3 px-4">Batalkan pesanan, kembalikan stok/slot booking.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-mono font-bold text-[#2D5AA0]">ping</td>
              <td className="py-3 px-4">Pengujian endpoint via tombol 'Uji Webhook' di console.</td>
              <td className="py-3 px-4">Pastikan endpoint merespons HTTP 200 OK.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <DocsHeading id="header-webhook" level={2}>
        HTTP Header Permintaan Webhook
      </DocsHeading>
      <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] my-3 shadow-sm">
        <table className="w-full text-left border-collapse text-[13px]">
          <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#64748B]">
            <tr>
              <th className="py-3 px-4 font-semibold">Header</th>
              <th className="py-3 px-4 font-semibold">Contoh Nilai</th>
              <th className="py-3 px-4 font-semibold">Kegunaan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0] text-[#475569]">
            <tr>
              <td className="py-3 px-4 font-mono font-bold text-[#0F172A]">X-CravePay-Event</td>
              <td className="py-3 px-4 font-mono">invoice.paid</td>
              <td className="py-3 px-4">Tipe event yang dikirimkan.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-mono font-bold text-[#0F172A]">X-CravePay-Event-Id</td>
              <td className="py-3 px-4 font-mono">evt_908a7b6c5d4e</td>
              <td className="py-3 px-4">ID unik event. Gunakan untuk pencegahan duplikasi (idempotensi).</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-mono font-bold text-[#0F172A]">X-CravePay-Signature</td>
              <td className="py-3 px-4 font-mono text-[11.5px] break-all">t=1730000000,v1=6a7b8c9d0e...</td>
              <td className="py-3 px-4">Timestamp dan hash tanda tangan HMAC-SHA256.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-mono font-bold text-[#0F172A]">User-Agent</td>
              <td className="py-3 px-4 font-mono">CravePay-Webhooks/1</td>
              <td className="py-3 px-4">Identitas pengirim webhook.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <DocsHeading id="struktur-payload" level={2}>
        Struktur Payload Webhook (JSON)
      </DocsHeading>
      <DocsCallout type="peringatan" title="Perhatian: Data Tagihan Ada di body.data">
        Pastikan kode backend-mu membaca data tagihan dari objek <code className="font-mono">body.data</code>, bukan dari root body!
      </DocsCallout>

      <DocsCodeBlock
        language="json"
        code={`{
  "id": "evt_908a7b6c5d4e",
  "type": "invoice.paid",
  "created_at": "2026-10-22T08:32:15Z",
  "data": {
    "id": "inv_8f7e6d5c4b",
    "order_id": "INV-2026-001",
    "amount": 75000,
    "status": "paid",
    "created_at": "2026-10-22T08:30:00Z",
    "expires_at": "2026-10-22T08:45:00Z",
    "mode": "live",
    "paid_at": "2026-10-22T08:32:15Z",
    "transaction_id": "TRX-SHOPEE-998877",
    "payment_type": "SHOPEEPAY_MUTATION"
  }
}`}
      />

      <DocsHeading id="verifikasi-tanda-tangan" level={2}>
        Verifikasi Tanda Tangan HMAC-SHA256
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Saat kamu mengatur URL webhook di console, kamu akan diberikan <strong>Webhook Secret</strong> (berawalan <code className="font-mono text-[#2D5AA0]">whsec_...</code>). Secret ini digunakan untuk memvalidasi bahwa payload benar-benar berasal dari Crave Pay.
      </p>

      <div className="space-y-2 text-[14px] text-[#475569] my-3">
        <p>1. Header <code className="font-mono text-[12.5px]">X-CravePay-Signature</code> terdiri dari format: <code className="font-mono text-[12.5px]">t=&lt;timestamp_unix&gt;,v1=&lt;hex_hash&gt;</code>.</p>
        <p>2. String yang di-hash adalah <code className="font-mono text-[12.5px] text-[#2D5AA0]">{"${t}.${rawBody}"}</code> (raw body sebelum di-JSON.parse).</p>
        <p>3. Hitung HMAC-SHA256 menggunakan webhook secret apa adanya (termasuk awalan <code className="font-mono text-[12.5px]">whsec_</code>).</p>
        <p>4. Gunakan perbandingan waktu-konstan (<em>constant-time comparison</em>) untuk mencegah timing attack.</p>
        <p>5. Tolak jika selisih waktu timestamp <code className="font-mono text-[12.5px]">t</code> dengan waktu server saat ini melebihi 300 detik (5 menit).</p>
      </div>

      <DocsHeading id="contoh-verifikasi" level={3}>
        Contoh Verifikasi Lengkap (Node.js & PHP)
      </DocsHeading>

      <DocsCodeTabs
        tabs={[
          {
            label: "Node.js (Express)",
            language: "javascript",
            code: `import crypto from "node:crypto";
import express from "express";

const app = express();

// PENTING: Gunakan express.raw agar mendapatkan Buffer mentah body sebelum diparse JSON
app.post("/api/webhooks/crave-pay", express.raw({ type: "application/json" }), (req, res) => {
  const header = req.get("X-CravePay-Signature") || "";
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=")));
  
  if (!parts.t || !parts.v1) {
    return res.status(400).send("Format header signature tidak valid");
  }

  // 1. Validasi timestamp anti-replay (toleransi 5 menit)
  const timestamp = Number(parts.t);
  const now = Math.floor(Date.now() / 1000);
  if (Math.abs(now - timestamp) > 300) {
    return res.status(400).send("Timestamp kedaluwarsa");
  }

  // 2. Hitung hash yang diharapkan
  const expected = crypto
    .createHmac("sha256", process.env.CRAVEPAY_WEBHOOK_SECRET)
    .update(\`\${parts.t}.\${req.body}\`)
    .digest("hex");

  const got = Buffer.from(parts.v1);
  const expBuf = Buffer.from(expected);

  // 3. Constant-time comparison (pastikan panjang sama terlebih dahulu)
  const isSignatureValid = got.length === expBuf.length && crypto.timingSafeEqual(expBuf, got);
  if (!isSignatureValid) {
    return res.status(400).send("Signature tidak valid");
  }

  // 4. Balas 200 OK secepatnya
  res.sendStatus(200);

  // 5. Parse body dan proses event secara asinkron
  const event = JSON.parse(req.body.toString());
  
  if (event.type === "invoice.paid") {
    const { order_id, amount, paid_at } = event.data;
    // Gunakan event.id (evt_...) untuk idempotensi agar tidak memproses pesanan ganda
    markOrderAsPaid(order_id, event.id, amount, paid_at);
  } else if (event.type === "invoice.expired") {
    cancelPendingOrder(event.data.order_id);
  }
});`,
          },
          {
            label: "PHP",
            language: "php",
            code: `<?php
// Ambil raw body sebelum di-parse
$rawBody = file_get_contents("php://input");
$signatureHeader = $_SERVER["HTTP_X_CRAVEPAY_SIGNATURE"] ?? "";

// Pecah bagian header (t=...,v1=...)
$parts = [];
foreach (explode(",", $signatureHeader) as $pair) {
    $items = explode("=", $pair, 2);
    if (count($items) === 2) {
        $parts[$items[0]] = $items[1];
    }
}

if (!isset($parts["t"]) || !isset($parts["v1"])) {
    http_response_code(400);
    exit("Header signature tidak lengkap");
}

// 1. Cek toleransi timestamp 5 menit
if (abs(time() - (int)$parts["t"]) > 300) {
    http_response_code(400);
    exit("Timestamp kedaluwarsa");
}

// 2. Hitung HMAC-SHA256
$payloadToSign = $parts["t"] . "." . $rawBody;
$secret = getenv("CRAVEPAY_WEBHOOK_SECRET");
$expected = hash_hmac("sha256", $payloadToSign, $secret);

// 3. Verifikasi waktu-konstan
if (!hash_equals($expected, $parts["v1"])) {
    http_response_code(400);
    exit("Signature tidak cocok");
}

// 4. Balas 200 OK
http_response_code(200);

// 5. Proses event
$event = json_decode($rawBody, true);
if ($event["type"] === "invoice.paid") {
    $orderId = $event["data"]["order_id"];
    $eventId = $event["id"];
    markOrderPaid($orderId, $eventId);
}
?>`,
          },
        ]}
      />

      <DocsHeading id="jadwal-retry" level={2}>
        Percobaan Ulang Otomatis (Retry Schedule)
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Hanya respons HTTP status <strong>2xx</strong> (misal 200 OK) yang dianggap berhasil oleh gateway. Jika server-mu merespons error (5xx, 4xx), timeout (&gt; 5 detik), atau koneksi gagal, Crave Pay akan menjadwalkan pengiriman ulang secara bertahap:
      </p>
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-[13px] font-mono text-slate-700 my-2">
        1 menit → 5 menit → 15 menit → 30 menit → 1 jam → 3 jam → 6 jam → 12 jam
      </div>
      <p className="text-[13.5px] text-[#64748B]">
        Total rentang percobaan ulang adalah sekitar 24 jam sebelum event ditandai gagal permanen. Kamu dapat melihat log 50 event terakhir dan menekan tombol <strong>Kirim Ulang Sekarang</strong> kapan saja di menu Aplikasi console.
      </p>
    </div>
  );
};
