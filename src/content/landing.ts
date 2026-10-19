/** Teks dan data landing page. Ubah isi di sini tanpa menyentuh komponen. */
import {
  CalendarDays,
  Coffee,
  Compass,
  Gift,
  GraduationCap,
  Home,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  Store,
  Ticket,
  UtensilsCrossed,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: "Beranda", href: "#home" },
  { label: "Tentang", href: "#about" },
  { label: "Fitur", href: "#features" },
  { label: "Cara kerja", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
];

export const heroWallets = [
  { t: "Go", bg: "bg-[#00AED6]" },
  { t: "OVO", bg: "bg-[#4C3494]" },
  { t: "DANA", bg: "bg-[#118EEA]" },
];

export const heroStats = [
  { value: "Rp0", label: "Potongan per transaksi" },
  { value: "10 mnt", label: "Masa berlaku QR" },
  { value: "1 : 1", label: "Satu bayar, satu tagihan" },
];

export const paymentBrands = [
  { label: "QRIS", cls: "text-[#E3161D] font-black tracking-tight" },
  { label: "GoPay", cls: "text-[#00AED6] font-extrabold" },
  { label: "OVO", cls: "text-[#4C3494] font-black tracking-wide" },
  { label: "DANA", cls: "text-[#118EEA] font-extrabold" },
  { label: "ShopeePay", cls: "text-[#EE4D2D] font-extrabold", wide: true },
];

export const aboutPoints: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: ShieldCheck, title: "Aman sejak awal", body: "Sesi Shopee terenkripsi, API key disimpan sebagai hash, dan OTP tidak pernah disimpan." },
  { icon: Compass, title: "Dashboard sederhana", body: "Pantau tagihan, merchant, dan API key dari satu tempat yang mudah dipahami." },
  { icon: Gift, title: "Tanpa potongan", body: "Tidak ada biaya per transaksi. Uang pelanggan masuk utuh ke tokomu." },
  { icon: Store, title: "Untuk UMKM & SaaS", body: "Cocok untuk kasir toko maupun aplikasi yang menagih pelanggannya." },
];

export interface Faq {
  id: string;
  question: string;
  answer: string;
}

export const leftFaqs: Faq[] = [
  {
    id: "left-0",
    question: "Bagaimana cara mulai memakai Crave Pay?",
    answer:
      "Buka dashboard, hubungkan toko ShopeePay-mu lewat OTP, tempel QRIS statis toko, lalu buat API key. Kamu bisa mencoba dulu di mode test tanpa uang sungguhan.",
  },
  {
    id: "left-1",
    question: "Apakah uang pembayaran lewat rekening Crave Pay?",
    answer:
      "Tidak. Pelanggan membayar langsung ke QRIS tokomu, jadi uang masuk ke ShopeePay merchant-mu sendiri. Crave Pay hanya membaca mutasi untuk menandai tagihan lunas.",
  },
  {
    id: "left-2",
    question: "Bagaimana pembayaran terdeteksi?",
    answer:
      "Gateway mencocokkan nominal, waktu, dan status transaksi di mutasi ShopeePay. Setiap transaksi hanya bisa melunasi satu tagihan, jadi pembayaran tidak tertukar antar pesanan.",
  },
  {
    id: "left-3",
    question: "Apakah ada potongan per transaksi?",
    answer: "Tidak ada potongan per transaksi dari Crave Pay. Selama masa uji coba gratis; paket berlangganan bulanan sedang disiapkan.",
  },
];

export const rightFaqs: Faq[] = [
  {
    id: "right-0",
    question: "Pelanggan bisa bayar pakai apa?",
    answer:
      "Semua aplikasi yang mendukung QRIS: GoPay, OVO, DANA, ShopeePay, LinkAja, dan mobile banking. Nominal sudah terkunci di QR, jadi pelanggan tidak perlu mengetik angka.",
  },
  {
    id: "right-1",
    question: "Apa yang terjadi kalau QR tidak dibayar?",
    answer:
      "Setiap tagihan berlaku 10 menit (bisa diatur 1 sampai 60 menit). Setelah itu statusnya kedaluwarsa dan aplikasimu bisa membuat QR baru.",
  },
  {
    id: "right-2",
    question: "Bisa dipakai di aplikasi buatan sendiri?",
    answer:
      "Bisa. Panggil dua endpoint dari server aplikasimu: buat tagihan dan cek status. Tagihan dengan order ID yang sama tidak akan dobel.",
  },
  {
    id: "right-3",
    question: "Apakah Crave Pay layanan resmi Shopee?",
    answer:
      "Bukan. Crave Pay terhubung ke akun Shopee Partner milikmu lewat login OTP. Sesi disimpan terenkripsi dan OTP tidak pernah disimpan.",
  },
];

export interface UseCase {
  quote: string;
  name: string;
  role: string;
  icon: LucideIcon;
}

export const useCasesRow1: UseCase[] = [
  { quote: "“Pesanan di kasir langsung lunas begitu pelanggan scan QR.”", name: "Kafe & resto", role: "QRIS di kasir", icon: Coffee },
  { quote: "“Slot lapangan baru terkunci setelah pembayaran masuk.”", name: "Booking lapangan", role: "Bayar saat reservasi", icon: CalendarDays },
  { quote: "“Checkout toko online tanpa transfer manual dan cek mutasi.”", name: "Toko online", role: "Pembayaran di checkout", icon: ShoppingBag },
  { quote: "“Pendaftaran kelas aktif otomatis setelah lunas.”", name: "Kursus & kelas", role: "Bayar biaya pendaftaran", icon: GraduationCap },
];

export const useCasesRow2: UseCase[] = [
  { quote: "“Tiket terkirim begitu QR dibayar, tanpa konfirmasi manual.”", name: "Event & tiket", role: "Penjualan tiket", icon: Ticket },
  { quote: "“Nota laundry ditandai lunas saat pelanggan mengambil cucian.”", name: "Laundry", role: "Bayar saat ambil", icon: Shirt },
  { quote: "“Tagihan sewa bulanan dengan nominal pas untuk tiap penyewa.”", name: "Kos & sewa", role: "Tagihan rutin", icon: Home },
  { quote: "“Teknisi kirim QR dari HP, pembayaran tercatat di sistem.”", name: "Jasa servis", role: "Bayar di lokasi", icon: Wrench },
  { quote: "“Pesanan katering dikonfirmasi setelah DP masuk.”", name: "Katering", role: "Uang muka pesanan", icon: UtensilsCrossed },
];
