import { DocsHeading } from "../../../components/docs/DocsHeading";
import { DocsCallout } from "../../../components/docs/DocsCallout";
import { DocsCodeBlock } from "../../../components/docs/DocsCodeTabs";

export const PopupCheckoutDoc = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h1 className="text-[30px] sm:text-[38px] font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.2]">
          Integrasi Popup Checkout (checkout.js)
        </h1>
        <p className="text-[16px] sm:text-[17px] text-[#475569] leading-relaxed">
          Tampilkan modal overlay pembayaran QRIS yang responsif, aman, dan dapat disesuaikan langsung di situs web tokomu menggunakan library ringan <code className="font-mono text-[14px]">checkout.js</code>.
        </p>
      </div>

      <DocsHeading id="cara-kerja-popup" level={2}>
        Alur Kerja Popup
      </DocsHeading>
      <ol className="list-decimal pl-6 space-y-2 text-[14px] text-[#475569] leading-relaxed">
        <li>Pelanggan menekan tombol <strong>Bayar Sekarang</strong> di keranjang belanja webmu.</li>
        <li>Browser mengirim request ke server backend-mu sendiri (misal <code className="font-mono text-[12.5px]">/api/checkout</code>).</li>
        <li>Server backend membuat tagihan ke Crave Pay dengan secret key (<code className="font-mono text-[12.5px]">POST /invoices</code>) dan menerima <code className="font-mono text-[12.5px]">token</code> checkout (<code className="font-mono text-[12.5px]">ctk_...</code>).</li>
        <li>Server mengembalikan nilai <code className="font-mono text-[12.5px]">token</code> tersebut ke browser.</li>
        <li>Browser memanggil <code className="font-mono text-[12.5px] font-bold text-[#2D5AA0]">CravePay.open(token, &#123; ... &#125;)</code> untuk menampilkan popup.</li>
      </ol>

      <DocsHeading id="memuat-script" level={2}>
        1. Memuat Script SDK
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Tambahkan tag script berikut sebelum penutup <code className="font-mono text-[13px]">&lt;/body&gt;</code> di halaman checkout websitemu. Sertakan client key aplikasimu pada atribut <code className="font-mono text-[13px]">data-client-key</code>:
      </p>

      <DocsCodeBlock
        language="html"
        code={`<script src="https://pay.craveservices.my.id/checkout.js" 
        data-client-key="pgk_pub_xxxxxxxxxxxxxxxx"></script>`}
      />

      <DocsHeading id="membuka-popup" level={2}>
        2. Membuka Modal Pembayaran
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Setelah mendapatkan token checkout dari server, panggil fungsi <code className="font-mono text-[13px]">CravePay.open</code>:
      </p>

      <DocsCodeBlock
        language="javascript"
        code={`// Panggil fungsi ini saat token checkout sudah didapatkan dari backend-mu
CravePay.open(checkoutToken, {
  onSuccess: (result) => {
    console.log("Pembayaran terkonfirmasi lunas:", result);
    // Arahkan ke halaman terima kasih / status pesanan
    window.location.href = "/pesanan/sukses?order_id=" + result.order_id;
  },
  onExpired: (result) => {
    console.log("Waktu tagihan telah kedaluwarsa:", result);
    alert("Waktu pembayaran telah habis. Silakan buat pesanan baru.");
  },
  onClose: () => {
    console.log("Pelanggan menutup popup tanpa membayar");
  }
});`}
      />

      <DocsCallout type="bahaya" title="Keamanan: Konfirmasi Lunas Wajib dari Server">
        Callback <code className="font-mono">onSuccess</code> di browser hanya berfungsi untuk memperbarui antarmuka pengguna (UI redirection). <strong>Jangan pernah</strong> menandai pesanan lunas di databasemu hanya berdasarkan callback JavaScript browser! Konfirmasi pelunasan yang sah dan aman wajib didasarkan pada webhook terverifikasi atau pemanggilan <code className="font-mono">GET /invoices/:id</code> dari backend-mu.
      </DocsCallout>

      <DocsHeading id="contoh-lengkap" level={2}>
        Contoh Lengkap Frontend HTML & JavaScript
      </DocsHeading>
      <DocsCodeBlock
        language="html"
        code={`<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>Checkout Toko Online</title>
</head>
<body>
  <h2>Total Belanja: Rp75.000</h2>
  <button id="btn-bayar">Bayar dengan QRIS</button>

  <!-- Crave Pay Checkout SDK -->
  <script src="https://pay.craveservices.my.id/checkout.js" 
          data-client-key="pgk_pub_live_xxxxxxxx"></script>

  <script>
    document.getElementById("btn-bayar").addEventListener("click", async () => {
      // 1. Minta token ke server-mu sendiri
      const res = await fetch("/api/buat-pesanan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keranjangId: "CART-99" })
      });
      const { token } = await res.json();

      // 2. Buka popup Crave Pay
      CravePay.open(token, {
        onSuccess: (data) => {
          window.location.href = "/pesanan/" + data.order_id;
        },
        onExpired: () => {
          alert("Waktu pembayaran QRIS habis. Silakan ulangi checkout.");
        },
        onClose: () => {
          console.log("Popup ditutup oleh pembeli");
        }
      });
    });
  </script>
</body>
</html>`}
      />

      <DocsHeading id="kustomisasi-tema" level={2}>
        Kustomisasi Tampilan Popup
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Modal checkout berjalan di dalam iframe aman yang di-host di domain Crave Pay. Desain tampilannya mengikuti pengaturan yang kamu konfigurasi di dashboard console (menu <strong>Tampilan Checkout</strong>):
      </p>
      <ul className="list-disc pl-6 space-y-1.5 text-[14px] text-[#475569]">
        <li><strong>Warna Aksen Brand:</strong> Warna tombol dan sorotan QR menyesuaikan identitas tokomu.</li>
        <li><strong>Mode Terang / Gelap:</strong> Sesuaikan kontras popup dengan preferensi tokomu.</li>
        <li><strong>Kelengkungan Sudut:</strong> Opsi sudut kartu (tajam, membulat, pill).</li>
        <li><strong>Responsif Otomatis:</strong> Di ponsel (&lt; 768px) modal tampil nyaman layar penuh, sedangkan di tablet dan desktop tampil sebagai kartu floating elegan di tengah layar.</li>
      </ul>
    </div>
  );
};
