import { DocsHeading } from "../../../components/docs/DocsHeading";
import { DocsCallout } from "../../../components/docs/DocsCallout";

export const KeamananDoc = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h1 className="text-[30px] sm:text-[38px] font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.2]">
          Praktik Terbaik Keamanan (Security Best Practices)
        </h1>
        <p className="text-[16px] sm:text-[17px] text-[#475569] leading-relaxed">
          Panduan langkah demi langkah untuk memastikan implementasi pembayaran di tokomu tetap aman, tahan manipulasi, dan mematuhi prinsip Zero-Trust.
        </p>
      </div>

      <DocsHeading id="pengelolaan-kunci" level={2}>
        1. Pengelolaan Secret Key di Server Backend
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Secret key (<code className="font-mono text-[12.5px] text-[#2D5AA0]">pgk_...</code>) adalah kredensial berkekuatan tinggi. Ikuti aturan wajib berikut:
      </p>
      <ul className="list-disc pl-6 space-y-2 text-[14px] text-[#475569]">
        <li>
          <strong>Simpan di Environment Variables:</strong> Jangan pernah menuliskan secret key langsung di kode sumber (<code className="font-mono">hardcoded</code>). Gunakan file <code className="font-mono">.env</code> yang dikecualikan di <code className="font-mono">.gitignore</code>.
        </li>
        <li>
          <strong>Gateway Hanya Simpan Hash:</strong> Di database Crave Pay, secret key tokomu tidak pernah disimpan dalam bentuk teks biasa (plain text), melainkan dalam bentuk cryptographic hash. Jika kunci hilang, kamu harus melakukan rotasi dari console.
        </li>
      </ul>

      <DocsHeading id="nominal-dari-database" level={2}>
        2. Hitung Nominal Selalu dari Database Server
      </DocsHeading>
      <DocsCallout type="bahaya" title="Pencegahan Manipulasi Harga (Price Tampering)">
        <strong>JANGAN PERNAH</strong> menerima nominal tagihan (<code className="font-mono">amount</code>) yang dikirim langsung dari browser atau aplikasi pembeli! Pelanggan yang berniat curang dapat dengan mudah mengubah nilai nominal di JavaScript console atau request HTTP.
      </DocsCallout>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Alur yang benar: browser hanya mengirimkan <code className="font-mono text-[12.5px]">orderId</code> atau daftar produk yang dibeli. Server backend-mu menghitung total harga dari database katalog resmi, lalu mengirimkan nominal tersebut ke Crave Pay.
      </p>

      <DocsHeading id="jangan-percaya-onsuccess" level={2}>
        3. Konfirmasi Pesanan Wajib dari Webhook
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Callback <code className="font-mono text-[12.5px]">onSuccess</code> di library <code className="font-mono text-[12.5px]">checkout.js</code> dijalankan di browser pembeli. Pengguna teknis dapat memanggil fungsi JavaScript tersebut secara manual di konsol browser mereka tanpa benar-benar mentransfer uang.
      </p>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Oleh karena itu, tandai pesanan sebagai <strong>lunas</strong> hanya jika server-mu telah menerima notifikasi webhook resmi dengan tanda tangan HMAC-SHA256 yang valid, atau melalui pemanggilan berkala <code className="font-mono text-[12.5px]">GET /invoices/:id</code> dari backend.
      </p>

      <DocsHeading id="keamanan-sesi-shopee" level={2}>
        4. Keamanan Sesi Akun Shopee Merchant
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Crave Pay menjaga keamanan akun tokomu dengan standar ketat:
      </p>
      <ul className="list-disc pl-6 space-y-1.5 text-[14px] text-[#475569]">
        <li>Password akun Shopee dan kode OTP tidak pernah disimpan di database kami.</li>
        <li>Token sesi merchant dienkripsi dengan algoritma AES-256 saat disimpan di gateway.</li>
        <li>Bila sesi kedaluwarsa, gateway langsung menolak pembuatan tagihan live baru (HTTP 503 <code className="font-mono">MERCHANT_DISCONNECTED</code>) dan mengirimkan email pemberitahuan ke Owner & Admin agar dana tidak tertahan.</li>
      </ul>
    </div>
  );
};
