/**
 * Contoh kode integrasi checkout (Node/Express) yang tampil di halaman Tampilan Checkout.
 * Nilai order & nominal selalu diambil dari pesanan di database developer, bukan ditulis tetap.
 */

export const GATEWAY_API = "https://crave-payment-services-57oz.vercel.app/api/v2";

/** Bagian server yang sama untuk popup & halaman bayar: ambil pesanan, buat tagihan. */
const createInvoice = `  // 1. Ambil pesanan dari database-mu (nominal JANGAN diambil dari browser)
  const order = await db.orders.findById(req.body.orderId);

  // 2. Buat tagihan di Crave Pay dengan secret key
  const r = await fetch("${GATEWAY_API}/invoices", {
    method: "POST",
    headers: {
      Authorization: \`Bearer \${process.env.CRAVEPAY_SECRET_KEY}\`, // pgk_... (atau pgk_test_... untuk mode test)
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ order_id: order.id, amount: order.total }),
  });
  const { token, redirect_url } = await r.json();`;

export const POPUP_SERVER = `// SERVER — route di backend-mu, dipanggil saat pelanggan klik "Bayar"
app.post("/api/checkout", async (req, res) => {
${createInvoice}

  // 3. Kirim token ke browser. Secret key tetap di server.
  res.json({ token });
});`;

export const REDIRECT_SERVER = `// SERVER — route di backend-mu, dipanggil saat pelanggan klik "Bayar"
app.post("/api/checkout", async (req, res) => {
${createInvoice}

  // 3. Arahkan pelanggan ke halaman bayar Crave Pay
  res.redirect(303, redirect_url);
});`;

export const POPUP_BROWSER = (clientKey: string) => `<!-- BROWSER — client key aman ditaruh di halaman -->
<script src="https://pay.craveservices.my.id/checkout.js"
        data-client-key="${clientKey}"></script>

<button id="bayar">Bayar</button>
<script>
  document.getElementById("bayar").onclick = async () => {
    // Minta token ke server-mu sendiri (langkah 1), bukan ke Crave Pay
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId: pesanan.id }),
    });
    const { token } = await res.json();

    CravePay.open(token, {
      onSuccess: () => (location.href = "/pesanan/" + pesanan.id),
      onClose: () => {},
    });
  };
</script>`;

export const REDIRECT_BROWSER = `<!-- BROWSER — cukup form biasa, tanpa JavaScript -->
<form method="POST" action="/api/checkout">
  <input type="hidden" name="orderId" value="{{ pesanan.id }}" />
  <button type="submit">Bayar</button>
</form>`;

export const WEBHOOK_SERVER = `// SERVER — Crave Pay memanggil URL webhook aplikasimu saat tagihan lunas
import crypto from "node:crypto";
import express from "express";

app.post("/api/webhooks/crave-pay", express.raw({ type: "application/json" }), async (req, res) => {
  const header = req.get("X-CravePay-Signature") || "";
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=")));
  const expected = crypto.createHmac("sha256", process.env.CRAVEPAY_WEBHOOK_SECRET).update(\`\${parts.t}.\${req.body}\`).digest("hex");
  const got = Buffer.from(parts.v1 || "");
  const ok = got.length === expected.length && crypto.timingSafeEqual(Buffer.from(expected), got);
  const fresh = Math.abs(Date.now() / 1000 - Number(parts.t)) < 300;
  if (!ok || !fresh) return res.sendStatus(400);

  const event = JSON.parse(req.body.toString());
  res.sendStatus(200); // Balas cepat, proses setelahnya
  if (event.type === "invoice.paid") {
    // Data tagihan ada di event.data, gunakan event.id untuk idempotensi
    await db.orders.markPaid(event.data.order_id, event.id);
  }
});

// Tanpa webhook? Cek status dari server:
// GET ${GATEWAY_API}/invoices/:id  (Authorization: Bearer secret key)`;
