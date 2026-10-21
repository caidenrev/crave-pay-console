import { Link } from "react-router-dom";
import { CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { DocsHeading } from "../../../components/docs/DocsHeading";
import { DocsCallout } from "../../../components/docs/DocsCallout";
import { DocsCodeBlock } from "../../../components/docs/DocsCodeTabs";
import { GATEWAY_API } from "../../integration";

export const PengenalanDoc = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h1 className="text-[30px] sm:text-[38px] font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.2]">
          Pengenalan Crave Pay API
        </h1>
        <p className="text-[16px] sm:text-[17px] text-[#475569] leading-relaxed">
          Dokumentasi resmi Crave Pay API v2 untuk integrasi pembayaran QRIS dinamis nominal pas dengan deteksi mutasi otomatis dan webhook real-time.
        </p>
      </div>

      <DocsCallout type="info" title="Base URL API v2">
        Seluruh panggilan API Crave Pay ditujukan ke endpoint basis berikut:
        <div className="mt-2 font-mono text-[13px] font-bold text-[#16325B] bg-white/80 p-2.5 rounded-lg border border-blue-200 select-all">
          {GATEWAY_API}
        </div>
      </DocsCallout>

      <DocsHeading id="apa-itu-crave-pay" level={2}>
        Apa yang Bisa Dilakukan Crave Pay?
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Crave Pay dirancang untuk menjembatani sistem kasir (POS), e-commerce, atau aplikasi reservasi dengan akun merchant ShopeePay tokomu. Alih-alih mengandalkan stiker QRIS statis yang mengharuskan kasir mengecek mutasi secara manual, Crave Pay membuat <strong>QR dinamis dengan nominal terkunci</strong> dan langsung mendeteksi saat pembayaran berhasil masuk.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
        <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
          <div className="flex items-center gap-2 font-bold text-[#0F172A] text-[15px] mb-1.5">
            <CheckCircle2 className="w-4.5 h-4.5 text-[#16A34A]" />
            <span>Nominal Pas & Anti Salah Ketik</span>
          </div>
          <p className="text-[13px] text-[#64748B] leading-relaxed">
            Nominal tagihan sudah terisi otomatis di QR. Pembeli cukup memindai dan menekan bayar tanpa perlu memasukkan nominal manual.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
          <div className="flex items-center gap-2 font-bold text-[#0F172A] text-[15px] mb-1.5">
            <Zap className="w-4.5 h-4.5 text-[#2D3FE7]" />
            <span>Konfirmasi Lunas Real-Time</span>
          </div>
          <p className="text-[13px] text-[#64748B] leading-relaxed">
            Gateway membaca mutasi ShopeePay merchant secara berkala dan mengirim notifikasi webhook ke aplikasimu seketika saat uang masuk.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
          <div className="flex items-center gap-2 font-bold text-[#0F172A] text-[15px] mb-1.5">
            <ShieldCheck className="w-4.5 h-4.5 text-[#16325B]" />
            <span>Dana Langsung ke Merchant</span>
          </div>
          <p className="text-[13px] text-[#64748B] leading-relaxed">
            Crave Pay tidak menampung saldo atau memotong dana transaksi. Uang penjualan pelanggan masuk 100% langsung ke rekening tokomu.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
          <div className="flex items-center gap-2 font-bold text-[#0F172A] text-[15px] mb-1.5">
            <CheckCircle2 className="w-4.5 h-4.5 text-[#D97706]" />
            <span>Mode Sandbox Gratis</span>
          </div>
          <p className="text-[13px] text-[#64748B] leading-relaxed">
            Disediakan merchant Sandbox bawaan di mode test, sehingga developer bisa menguji alur integrasi tanpa perlu menghubungkan ShopeePay sungguhan.
          </p>
        </div>
      </div>

      <DocsHeading id="arsitektur-sederhana" level={2}>
        Arsitektur Integrasi
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Integrasi Crave Pay hanya memerlukan dua langkah di sisi server:
      </p>
      <ol className="list-decimal pl-6 space-y-2 text-[14px] text-[#475569] leading-relaxed">
        <li>
          <strong>Buat Tagihan:</strong> Server backend memanggil <code className="font-mono text-[12.5px] text-[#2D3FE7] bg-slate-100 px-1 py-0.5 rounded">POST /invoices</code> menggunakan secret key untuk mendapatkan QR code dan token pembayaran.
        </li>
        <li>
          <strong>Terima Notifikasi:</strong> Server backend menerima webhook <code className="font-mono text-[12.5px] text-[#16A34A] bg-slate-100 px-1 py-0.5 rounded">invoice.paid</code> saat pembeli berhasil melakukan pembayaran.
        </li>
      </ol>

      <DocsHeading id="contoh-ringkas" level={3}>
        Contoh Request Pembuatan Tagihan
      </DocsHeading>
      <DocsCodeBlock
        language="bash"
        code={`curl -X POST "${GATEWAY_API}/invoices" \\
  -H "Authorization: Bearer pgk_test_contoh_key" \\
  -H "Content-Type: application/json" \\
  -d '{
    "order_id": "ORD-10023",
    "amount": 35000,
    "expires_in_minutes": 10
  }'`}
      />

      <DocsHeading id="langkah-selanjutnya" level={2}>
        Langkah Selanjutnya
      </DocsHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
        <Link
          to="/dokumentasi/mulai-cepat"
          className="p-5 rounded-2xl border border-[#E2E8F0] hover:border-[#2D3FE7] transition-all bg-white group shadow-sm flex flex-col justify-between"
        >
          <div>
            <div className="text-[11px] font-bold text-[#2D3FE7] uppercase tracking-wider mb-1">Panduan</div>
            <h4 className="text-[16px] font-bold text-[#0F172A] group-hover:text-[#2D3FE7] transition-colors">
              Mulai Cepat 5 Menit →
            </h4>
            <p className="text-[12.5px] text-[#64748B] mt-1.5">
              Alur dari nol hingga tagihan pertama lunas di mode test menggunakan merchant Sandbox.
            </p>
          </div>
        </Link>

        <Link
          to="/dokumentasi/konsep"
          className="p-5 rounded-2xl border border-[#E2E8F0] hover:border-[#2D3FE7] transition-all bg-white group shadow-sm flex flex-col justify-between"
        >
          <div>
            <div className="text-[11px] font-bold text-[#16325B] uppercase tracking-wider mb-1">Fondasi</div>
            <h4 className="text-[16px] font-bold text-[#0F172A] group-hover:text-[#16325B] transition-colors">
              Pahami Konsep Inti →
            </h4>
            <p className="text-[12.5px] text-[#64748B] mt-1.5">
              Pelajari organisasi, merchant, aplikasi, secret key, client key, dan siklus tagihan.
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
};
