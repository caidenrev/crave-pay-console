/**
 * Smooth scroll landing (Lenis), dengan pengaturan sama seperti landing Crave.
 * Hanya aktif di halaman landing; dimatikan untuk pengguna yang memilih
 * "kurangi gerakan" di sistemnya (scroll biasa tetap jalan).
 */
import type Lenis from "lenis";

let lenis: Lenis | null = null;

/** Jarak dari atas saat melompat ke section (tinggi navbar mengambang). */
export const ANCHOR_OFFSET = -88;

export function scrollToTarget(target: string | number) {
  if (typeof target === "string") {
    const el = target === "#" || target === "#home" ? null : document.querySelector<HTMLElement>(target);
    if (target !== "#" && target !== "#home" && !el) return;
    if (lenis) lenis.scrollTo(el ?? 0, { offset: el ? ANCHOR_OFFSET : 0 });
    else if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + ANCHOR_OFFSET, behavior: "smooth" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
    if (target.startsWith("#")) window.history.replaceState(null, "", target === "#home" ? window.location.pathname : target);
    return;
  }
  if (lenis) lenis.scrollTo(target);
  else window.scrollTo({ top: target, behavior: "smooth" });
}

/** Pasang Lenis + penanganan tautan "#section"; kembalikan fungsi pembersih. */
export function startSmoothScroll(): () => void {
  let cancelled = false;
  let raf = 0;
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  if (!reduce) {
    void import("lenis").then(({ default: LenisCtor }) => {
      if (cancelled) return;
      lenis = new LenisCtor({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        syncTouch: true,
        syncTouchLerp: 0.075,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      });
      const loop = (time: number) => {
        lenis?.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    });
  }

  // semua tautan "#..." di landing ikut smooth scroll dengan jarak navbar
  const onClick = (e: MouseEvent) => {
    const link = (e.target as HTMLElement).closest("a");
    const href = link?.getAttribute("href");
    if (!href || !href.startsWith("#") || link?.target === "_blank") return;
    e.preventDefault();
    scrollToTarget(href);
  };
  document.addEventListener("click", onClick);

  // dibuka langsung dengan #section: lompat setelah halaman siap
  if (window.location.hash) window.setTimeout(() => scrollToTarget(window.location.hash), 150);

  return () => {
    cancelled = true;
    if (raf) cancelAnimationFrame(raf);
    lenis?.destroy();
    lenis = null;
    document.removeEventListener("click", onClick);
  };
}
