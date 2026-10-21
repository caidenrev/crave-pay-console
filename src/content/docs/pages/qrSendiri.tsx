import { DocsHeading } from "../../../components/docs/DocsHeading";
import { DocsCallout } from "../../../components/docs/DocsCallout";
import { DocsCodeTabs, DocsCodeBlock } from "../../../components/docs/DocsCodeTabs";

export const QrSendiriDoc = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h1 className="text-[30px] sm:text-[38px] font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.2]">
          Menampilkan QRIS Sendiri (Custom UI / Struk)
        </h1>
        <p className="text-[16px] sm:text-[17px] text-[#475569] leading-relaxed">
          Gunakan payload string QRIS atau gambar Base64 untuk mendesain antarmuka pembayaran kustommu sendiri, mencetak ke kertas struk printer thermal, atau di aplikasi mobile native.
        </p>
      </div>

      <DocsHeading id="data-qr-yang-disediakan" level={2}>
        Data QR pada Respons Tagihan
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Setiap pemanggilan <code className="font-mono text-[12.5px] bg-slate-100 px-1 py-0.5 rounded">POST /invoices</code> mengembalikan dua bentuk representasi QR code:
      </p>
      <ul className="list-disc pl-6 space-y-2 text-[14px] text-[#475569]">
        <li>
          <code className="font-mono font-bold text-[#2D3FE7]">qris_string</code>: Teks raw standar QRIS (EMVCo payload). Sangat ideal untuk dirender ulang menggunakan library QR di aplikasi native atau dikirim langsung sebagai perintah cetak ESC/POS printer kasir.
        </li>
        <li>
          <code className="font-mono font-bold text-[#2D3FE7]">qris_image_base64</code>: String data URL PNG beresolusi tajam (<code className="font-mono text-[12px]">data:image/png;base64,...</code>). Dapat langsung ditempelkan ke atribut <code className="font-mono text-[12px]">src</code> tag <code className="font-mono text-[12px]">&lt;img&gt;</code> tanpa library tambahan.
        </li>
      </ul>

      <DocsHeading id="cara-1-tag-img" level={2}>
        Cara 1: Gunakan qris_image_base64 di Tag &lt;img&gt;
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Cara paling cepat dan ringan tanpa perlu menginstal generator QR code di frontend webmu:
      </p>

      <DocsCodeBlock
        language="html"
        code={`<!-- Tampilkan langsung gambar QR dari respons API -->
<div class="qr-card">
  <h3>Scan untuk Bayar: Rp75.000</h3>
  <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..." 
       alt="QRIS Pembayaran" 
       width="260" 
       height="260" />
  <p>Gunakan GoPay, OVO, DANA, ShopeePay, atau m-Banking</p>
</div>`}
      />

      <DocsHeading id="cara-2-react-qrcode" level={2}>
        Cara 2: Render dengan Library (React / React Native)
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Jika kamu membutuhkan kontrol ukuran dinamis atau ingin menyisipkan logo di tengah QR:
      </p>

      <DocsCodeBlock
        language="javascript"
        code={`import { QRCodeSVG } from "qrcode.react";

export function CustomCheckoutScreen({ invoice }) {
  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-2xl shadow">
      <h2 className="text-xl font-bold">Total: Rp{invoice.amount.toLocaleString("id-ID")}</h2>
      <div className="p-4 bg-white border rounded-xl my-4">
        <QRCodeSVG 
          value={invoice.qris_string} 
          size={240} 
          level="M" 
        />
      </div>
      <p className="text-sm text-gray-500">Batas waktu bayar: 10 menit</p>
    </div>
  );
}`}
      />

      <DocsHeading id="cara-3-printer-kasir" level={2}>
        Cara 3: Cetak ke Printer Thermal Kasir (ESC/POS)
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Untuk sistem kasir toko fisik (POS desktop / Android), kirimkan string QRIS langsung ke printer struk thermal bluetooth / USB via perintah ESC/POS QR code:
      </p>

      <DocsCodeTabs
        tabs={[
          {
            label: "Node.js (node-escpos)",
            language: "javascript",
            code: `const escpos = require("escpos");
escpos.USB = require("escpos-usb");

const device = new escpos.USB();
const printer = new escpos.Printer(device);

device.open(function() {
  printer
    .align("ct")
    .text("KAFE CRAVE KOPI")
    .text("--------------------------------")
    .text(\`Total Belanja: Rp\${invoice.amount}\`)
    .text("Scan QRIS di bawah ini:")
    // Cetak QR code menggunakan qris_string dari Crave Pay
    .qrimage(invoice.qris_string, function() {
      this.text("--------------------------------");
      this.text("Terima kasih atas kunjungan Anda");
      this.cut();
      this.close();
    });
});`,
          },
        ]}
      />

      <DocsCallout type="info" title="Pengecekan Status Tetap Berjalan">
        Meskipun kamu merender QR sendiri tanpa popup Crave Pay, pengecekan mutasi ShopeePay di backend kami tetap aktif setiap menit. Server tokomu akan tetap menerima notifikasi webhook begitu pembayaran pelanggan berhasil terdeteksi.
      </DocsCallout>
    </div>
  );
};
