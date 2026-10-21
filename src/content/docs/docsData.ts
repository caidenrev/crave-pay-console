import { DocCategoryGroup, DocPageData } from "./types";
import { PengenalanDoc } from "./pages/pengenalan";
import { MulaiCepatDoc } from "./pages/mulaiCepat";
import { KonsepDoc } from "./pages/konsep";
import { AutentikasiDoc } from "./pages/autentikasi";
import { MembuatTagihanDoc } from "./pages/membuatTagihan";
import { CekStatusDoc } from "./pages/cekStatus";
import { PopupCheckoutDoc } from "./pages/popupCheckout";
import { HalamanBayarDoc } from "./pages/halamanBayar";
import { QrSendiriDoc } from "./pages/qrSendiri";
import { WebhookDoc } from "./pages/webhook";
import { ModeTestDoc } from "./pages/modeTest";
import { ReferensiApiDoc } from "./pages/referensiApi";
import { KodeErrorDoc } from "./pages/kodeError";
import { BatasanDoc } from "./pages/batasan";
import { KeamananDoc } from "./pages/keamanan";
import { PertanyaanUmumDoc } from "./pages/pertanyaanUmum";

export const ALL_DOCS: DocPageData[] = [
  // 1. Memulai
  {
    slug: "pengenalan",
    title: "Pengenalan API",
    description: "Gambaran umum Crave Pay API v2 untuk pembayaran QRIS dinamis nominal pas.",
    category: "Memulai",
    component: PengenalanDoc,
    headings: [
      { id: "apa-itu-crave-pay", text: "Apa yang Bisa Dilakukan Crave Pay?", level: 2 },
      { id: "arsitektur-sederhana", text: "Arsitektur Integrasi", level: 2 },
      { id: "contoh-ringkas", text: "Contoh Request", level: 3 },
      { id: "langkah-selanjutnya", text: "Langkah Selanjutnya", level: 2 },
    ],
  },
  {
    slug: "mulai-cepat",
    title: "Mulai Cepat (5 Menit)",
    description: "Dari nol sampai tagihan pertama lunas di mode test dengan merchant Sandbox.",
    category: "Memulai",
    component: MulaiCepatDoc,
    headings: [
      { id: "langkah-1-minta-akses", text: "1. Masuk ke Console", level: 2 },
      { id: "langkah-2-dapatkan-api-key", text: "2. Ambil API Key Test", level: 2 },
      { id: "langkah-3-buat-tagihan", text: "3. Buat Tagihan Pertama", level: 2 },
      { id: "langkah-4-buka-halaman-bayar", text: "4. Buka Halaman Bayar", level: 2 },
      { id: "langkah-5-simulasikan-lunas", text: "5. Simulasikan Lunas", level: 2 },
    ],
  },
  {
    slug: "konsep",
    title: "Konsep Inti",
    description: "Organisasi, merchant sandbox, aplikasi, secret & client key, token, dan tagihan.",
    category: "Memulai",
    component: KonsepDoc,
    headings: [
      { id: "organisasi", text: "1. Organisasi", level: 2 },
      { id: "merchant-dan-sandbox", text: "2. Merchant & Sandbox", level: 2 },
      { id: "aplikasi-dan-kunci", text: "3. Aplikasi & API Keys", level: 2 },
      { id: "token-checkout", text: "4. Token Checkout", level: 2 },
      { id: "tagihan-dan-status", text: "5. Tagihan & Status", level: 2 },
      { id: "webhook-dan-event", text: "6. Webhook", level: 2 },
    ],
  },

  // 2. Integrasi
  {
    slug: "autentikasi",
    title: "Autentikasi & Kunci",
    description: "Format Bearer token, prefix key, client key, dan rotasi API key.",
    category: "Integrasi",
    component: AutentikasiDoc,
    headings: [
      { id: "header-otorisasi", text: "Header Autentikasi", level: 2 },
      { id: "format-dan-prefix-kunci", text: "Format & Prefix Kunci", level: 2 },
      { id: "contoh-implementasi", text: "Contoh Pengiriman Header", level: 2 },
      { id: "rotasi-kunci", text: "Rotasi API Key", level: 2 },
    ],
  },
  {
    slug: "membuat-tagihan",
    title: "Membuat Tagihan",
    description: "Spesifikasi endpoint POST /api/v2/invoices, aturan field, dan idempotensi.",
    category: "Integrasi",
    component: MembuatTagihanDoc,
    headings: [
      { id: "request-headers", text: "Request Headers", level: 2 },
      { id: "request-body", text: "Request Body (JSON)", level: 2 },
      { id: "idempotensi", text: "Idempotensi Pembuatan", level: 2 },
      { id: "contoh-kode", text: "Contoh Pembuatan Tagihan", level: 2 },
      { id: "respons-tagihan", text: "Struktur Respons", level: 2 },
      { id: "kemungkinan-error", text: "Kemungkinan Error", level: 2 },
    ],
  },
  {
    slug: "cek-status",
    title: "Cek Status Tagihan",
    description: "Endpoint GET /api/v2/invoices/:id, polling status, dan penanganan warning.",
    category: "Integrasi",
    component: CekStatusDoc,
    headings: [
      { id: "autentikasi-dan-akses", text: "Autentikasi & Akses", level: 2 },
      { id: "contoh-request", text: "Contoh Request", level: 2 },
      { id: "respons-lunas", text: "Struktur Respons Lunas", level: 2 },
      { id: "penanganan-warning", text: "Field Warning Pending", level: 2 },
      { id: "strategi-polling", text: "Praktik Polling", level: 2 },
    ],
  },
  {
    slug: "popup-checkout",
    title: "Popup Checkout (JS)",
    description: "Panduan library checkout.js dan CravePay.open modal overlay responsif.",
    category: "Integrasi",
    component: PopupCheckoutDoc,
    headings: [
      { id: "cara-kerja-popup", text: "Alur Kerja Popup", level: 2 },
      { id: "memuat-script", text: "1. Memuat Script SDK", level: 2 },
      { id: "membuka-popup", text: "2. Membuka Modal", level: 2 },
      { id: "contoh-lengkap", text: "Contoh Frontend Lengkap", level: 2 },
      { id: "kustomisasi-tema", text: "Kustomisasi Tampilan", level: 2 },
    ],
  },
  {
    slug: "halaman-bayar",
    title: "Halaman Bayar (Redirect)",
    description: "Mengarahkan pelanggan ke halaman hosted redirect_url dengan token checkout.",
    category: "Integrasi",
    component: HalamanBayarDoc,
    headings: [
      { id: "cara-kerja-redirect", text: "Alur Redirect Sederhana", level: 2 },
      { id: "contoh-redirect-server", text: "Contoh Implementasi Backend", level: 2 },
      { id: "fitur-halaman-bayar", text: "Fitur Halaman Bayar", level: 2 },
    ],
  },
  {
    slug: "qr-sendiri",
    title: "Menampilkan QR Sendiri",
    description: "Render QR kustom via qris_string atau cetak ke printer thermal kasir.",
    category: "Integrasi",
    component: QrSendiriDoc,
    headings: [
      { id: "data-qr-yang-disediakan", text: "Data QR pada Respons", level: 2 },
      { id: "cara-1-tag-img", text: "1. Gunakan qris_image_base64", level: 2 },
      { id: "cara-2-react-qrcode", text: "2. Render dengan Library", level: 2 },
      { id: "cara-3-printer-kasir", text: "3. Cetak ke Printer Thermal", level: 2 },
    ],
  },
  {
    slug: "webhook",
    title: "Webhook & Signature",
    description: "Event invoice.paid, verifikasi tanda tangan HMAC-SHA256, dan jadwal retry.",
    category: "Integrasi",
    component: WebhookDoc,
    headings: [
      { id: "konfigurasi-url", text: "Konfigurasi URL Webhook", level: 2 },
      { id: "jenis-event", text: "Jenis Event Webhook", level: 2 },
      { id: "header-webhook", text: "HTTP Header Permintaan", level: 2 },
      { id: "struktur-payload", text: "Struktur Payload (JSON)", level: 2 },
      { id: "verifikasi-tanda-tangan", text: "Verifikasi HMAC-SHA256", level: 2 },
      { id: "contoh-verifikasi", text: "Contoh Kode Verifikasi", level: 3 },
      { id: "jadwal-retry", text: "Jadwal Percobaan Ulang", level: 2 },
    ],
  },
  {
    slug: "mode-test",
    title: "Mode Test & Sandbox",
    description: "Pengujian simulasi tagihan, QR palsu yang aman, dan merchant Sandbox.",
    category: "Integrasi",
    component: ModeTestDoc,
    headings: [
      { id: "karakteristik-mode-test", text: "Karakteristik Mode Test", level: 2 },
      { id: "merchant-sandbox", text: "Merchant Sandbox", level: 2 },
      { id: "endpoint-simulasi", text: "Endpoint Simulasi", level: 2 },
    ],
  },

  // 3. Referensi
  {
    slug: "referensi-api",
    title: "Referensi API",
    description: "Spesifikasi lengkap seluruh endpoint publik Crave Pay API v2.",
    category: "Referensi",
    component: ReferensiApiDoc,
    headings: [
      { id: "tabel-endpoint", text: "Daftar Semua Endpoint", level: 2 },
      { id: "endpoint-post-invoices", text: "1. POST /invoices", level: 2 },
      { id: "endpoint-get-invoice", text: "2. GET /invoices/:id", level: 2 },
      { id: "endpoint-get-merchant", text: "3. GET /merchant", level: 2 },
      { id: "endpoint-simulate", text: "4. POST /invoices/:id/simulate", level: 2 },
    ],
  },
  {
    slug: "kode-error",
    title: "Kode Error",
    description: "Format respons error standar dan daftar kode error API v2.",
    category: "Referensi",
    component: KodeErrorDoc,
    headings: [
      { id: "format-respons-error", text: "Format Respons Error", level: 2 },
      { id: "tabel-kode-error", text: "Daftar Lengkap Kode Error", level: 2 },
    ],
  },
  {
    slug: "batasan",
    title: "Batasan Sistem",
    description: "Batas nominal transaksi, masa berlaku, panjang order_id, dan kuota akun.",
    category: "Referensi",
    component: BatasanDoc,
    headings: [
      { id: "batasan-transaksi", text: "Batasan Tagihan & Transaksi", level: 2 },
      { id: "batasan-webhook", text: "Batasan Webhook", level: 2 },
      { id: "batasan-akun", text: "Batasan Akun & Organisasi", level: 2 },
    ],
  },
  {
    slug: "keamanan",
    title: "Praktik Keamanan",
    description: "Zero-Trust, perlindungan secret key, verifikasi webhook, dan mitigasi risiko.",
    category: "Referensi",
    component: KeamananDoc,
    headings: [
      { id: "pengelolaan-kunci", text: "1. Pengelolaan Secret Key", level: 2 },
      { id: "nominal-dari-database", text: "2. Nominal dari Database Server", level: 2 },
      { id: "jangan-percaya-onsuccess", text: "3. Konfirmasi Wajib dari Webhook", level: 2 },
      { id: "keamanan-sesi-shopee", text: "4. Keamanan Sesi Shopee", level: 2 },
    ],
  },
  {
    slug: "pertanyaan-umum",
    title: "Pertanyaan Umum (FAQ)",
    description: "Troubleshooting merchant terputus, mutasi terlambat, dan pengujian webhook.",
    category: "Referensi",
    component: PertanyaanUmumDoc,
    headings: [
      { id: "merchant-terputus", text: "1. Merchant Terputus", level: 2 },
      { id: "pembayaran-belum-lunas", text: "2. Pembayaran Belum Lunas", level: 2 },
      { id: "webhook-gagal-terkirim", text: "3. Webhook Tidak Diterima", level: 2 },
      { id: "uji-coba-localhost", text: "4. Uji Coba Localhost", level: 2 },
      { id: "idempotensi-order-id", text: "5. Idempotensi Order ID", level: 2 },
      { id: "bantuan-tambahan", text: "Butuh Bantuan Lebih Lanjut?", level: 2 },
    ],
  },
];

export const DOC_GROUPS: DocCategoryGroup[] = [
  {
    category: "Memulai",
    items: ALL_DOCS.filter((d) => d.category === "Memulai").map((d) => ({
      slug: d.slug,
      title: d.title,
      description: d.description,
    })),
  },
  {
    category: "Integrasi",
    items: ALL_DOCS.filter((d) => d.category === "Integrasi").map((d) => ({
      slug: d.slug,
      title: d.title,
      description: d.description,
    })),
  },
  {
    category: "Referensi",
    items: ALL_DOCS.filter((d) => d.category === "Referensi").map((d) => ({
      slug: d.slug,
      title: d.title,
      description: d.description,
    })),
  },
];

export function getDocBySlug(slug?: string): DocPageData {
  if (!slug) return ALL_DOCS[0];
  const found = ALL_DOCS.find((d) => d.slug === slug);
  return found || ALL_DOCS[0];
}

export function getPrevNextDocs(slug?: string): {
  prev: DocPageData | null;
  next: DocPageData | null;
} {
  const current = getDocBySlug(slug);
  const index = ALL_DOCS.findIndex((d) => d.slug === current.slug);
  return {
    prev: index > 0 ? ALL_DOCS[index - 1] : null,
    next: index < ALL_DOCS.length - 1 ? ALL_DOCS[index + 1] : null,
  };
}
