/**
 * Klien Supabase Auth untuk login console.
 *
 * Akun dibuat lewat undangan (pendaftaran publik dimatikan di Supabase).
 * Tautan undangan & reset password memakai alur "implicit": Supabase
 * mengarahkan kembali dengan #access_token=…&type=invite|recovery.
 */
import { createClient, type AuthError, type SupabaseClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

// Dibaca sebelum createClient, karena klien menghapus hash setelah memprosesnya.
const hash = typeof window === "undefined" ? new URLSearchParams() : new URLSearchParams(window.location.hash.replace(/^#/, ""));
/** Jenis tautan email yang membuka halaman ini: invite, recovery, signup, atau null. */
export const initialAuthType = hash.get("type");
/** Pesan error dari tautan email (mis. tautan kedaluwarsa), atau null. */
export const initialAuthError = hash.get("error_description");

export const supabase: SupabaseClient | null =
  url && anonKey
    ? createClient(url, anonKey, {
        auth: { flowType: "implicit", persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
      })
    : null;

/** Terjemahkan error Supabase Auth ke pesan yang ramah. */
export function authErrorText(err: AuthError | Error | null | undefined): string {
  const msg = (err?.message ?? "").toLowerCase();
  if (!msg) return "Terjadi kesalahan. Coba lagi.";
  if (msg.includes("invalid login credentials")) return "Email atau password salah.";
  if (msg.includes("email not confirmed")) return "Email belum dikonfirmasi. Buka tautan di email undanganmu dulu.";
  if (msg.includes("rate limit") || msg.includes("too many")) return "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.";
  if (msg.includes("password should be") || msg.includes("weak")) return "Password terlalu lemah. Gunakan minimal 8 karakter dengan kombinasi huruf dan angka.";
  if (msg.includes("same password") || msg.includes("different from the old")) return "Password baru harus berbeda dari password lama.";
  if (msg.includes("expired") || (msg.includes("invalid") && msg.includes("token"))) return "Tautan sudah kedaluwarsa atau tidak valid. Minta tautan baru.";
  if (msg.includes("fetch") || msg.includes("network")) return "Tidak bisa terhubung. Periksa koneksi internetmu.";
  return err?.message ?? "Terjadi kesalahan. Coba lagi.";
}
