import { DocsHeading } from "../../../components/docs/DocsHeading";

export const PertanyaanUmumDoc = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h1 className="text-[30px] sm:text-[38px] font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.2]">
          Pertanyaan Umum & Troubleshooting (FAQ)
        </h1>
        <p className="text-[16px] sm:text-[17px] text-[#475569] leading-relaxed">
          Jawaban atas kendala teknis yang paling sering ditemui saat mengintegrasikan Crave Pay.
        </p>
      </div>

      <DocsHeading id="merchant-terputus" level={2}>
        1. Mengapa status merchant menjadi "Terputus" (MERCHANT_DISCONNECTED)?
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Sesi login akun Shopee Partner memiliki masa berlaku keamanan dari pihak Shopee. Jika sesi kedaluwarsa atau terjadi pergantian kata sandi akun, Crave Pay tidak dapat lagi membaca mutasi secara otomatis.
      </p>
      <p className="text-[14px] text-[#475569]">
        <strong>Solusi:</strong> Masuk ke console di menu <strong>Merchant</strong>, klik tombol <strong>Hubungkan Ulang</strong>, lalu masukkan kode OTP Shopee Partner yang dikirimkan via WhatsApp atau SMS. Sesi akan langsung aktif kembali.
      </p>

      <DocsHeading id="pembayaran-belum-lunas" level={2}>
        2. Pelanggan sudah bayar, tetapi tagihan belum berstatus "paid"?
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Pemeriksaan mutasi mencocokkan tiga parameter: <strong>nominal</strong>, <strong>waktu</strong>, dan <strong>status mutasi ShopeePay</strong>. Periksa kemungkinan berikut:
      </p>
      <ul className="list-disc pl-6 space-y-1.5 text-[14px] text-[#475569]">
        <li>
          <strong>Nominal tidak pas:</strong> Pelanggan mungkin mentransfer manual atau mengubah nominal di aplikasi bank mereka sehingga berbeda dengan nominal tagihan.
        </li>
        <li>
          <strong>Dibayar setelah kedaluwarsa:</strong> Pelanggan membayar setelah waktu tagihan habis (<code className="font-mono text-[12px]">expired</code>). Uang tetap masuk ke saldo ShopeePay tokomu, namun tagihan di Crave Pay tidak lagi aktif.
        </li>
        <li>
          <strong>Keterlambatan mutasi Shopee:</strong> Terkadang jaringan perbankan membutuhkan waktu 1–2 menit untuk merefleksikan saldo di mutasi merchant.
        </li>
      </ul>

      <DocsHeading id="webhook-gagal-terkirim" level={2}>
        3. Webhook tidak kunjung diterima di server aplikasi?
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Lakukan langkah diagnostik berikut:
      </p>
      <ul className="list-disc pl-6 space-y-1.5 text-[14px] text-[#475569]">
        <li>
          Buka menu <strong>Aplikasi → ⋯ (Opsi) → Log Webhook</strong> di console. Di sana kamu dapat melihat kode status HTTP yang dikembalikan server-mu (misal 500, 404, atau timeout) beserta pesan error.
        </li>
        <li>
          Pastikan endpoint-mu merespons dengan HTTP status <strong>200 OK</strong> secepatnya (&lt; 5 detik).
        </li>
        <li>
          Pastikan firewall / reverse proxy (Cloudflare, Nginx) tidak memblokir User-Agent <code className="font-mono text-[12px]">CravePay-Webhooks/1</code>.
        </li>
      </ul>

      <DocsHeading id="uji-coba-localhost" level={2}>
        4. Bagaimana cara menguji webhook di komputer lokal (localhost)?
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Crave Pay menolak URL webhook yang mengarah ke <code className="font-mono text-[12.5px]">localhost</code> atau IP privat (127.0.0.1). Gunakan perangkat tunneling seperti <strong>ngrok</strong>:
      </p>
      <div className="p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-[13px] my-2">
        ngrok http 3000
      </div>
      <p className="text-[13.5px] text-[#64748B]">
        Salin URL HTTPS yang dihasilkan ngrok (misal <code className="font-mono">https://abc123.ngrok-free.app/api/webhooks/crave-pay</code>) dan tempelkan ke konfigurasi webhook aplikasi di console.
      </p>

      <DocsHeading id="idempotensi-order-id" level={2}>
        5. Apakah satu order_id bisa dibuat berulang kali?
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Bisa, selama nominal <code className="font-mono text-[12.5px]">amount</code> sama persis. Gateway akan mengembalikan objek tagihan yang sama (HTTP 200 OK) tanpa membuat QR atau tagihan dobel. Namun jika <code className="font-mono text-[12.5px]">order_id</code> sama dikirimkan dengan nominal berbeda, API akan menolak dengan error HTTP 409 <code className="font-mono">ORDER_EXISTS</code>.
      </p>

      <DocsHeading id="bantuan-tambahan" level={2}>
        Butuh Bantuan Teknis Lebih Lanjut?
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Jika ada kendala integrasi yang belum terjawab di dokumentasi ini, hubungi tim pengembang kami melalui email{" "}
        <a href="mailto:support@craveservices.my.id" className="text-[#2D5AA0] font-semibold underline">
          support@craveservices.my.id
        </a>.
      </p>
    </div>
  );
};
