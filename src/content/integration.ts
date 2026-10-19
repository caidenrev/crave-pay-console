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
      Authorization: \`Bearer \${process.env.CRAVEPAY_SECRET_KEY}\`, // pgk_live_…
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
app.post("/api/webhooks/crave-pay", async (req, res) => {
  const { order_id, status } = req.body;
  if (status === "paid") await db.orders.markPaid(order_id);
  res.sendStatus(200);
});

// Tanpa webhook? Cek status dari server:
// GET ${GATEWAY_API}/invoices/:id  (Authorization: Bearer secret key)`;
