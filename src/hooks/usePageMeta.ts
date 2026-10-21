import { useEffect } from "react";

/**
 * Hook sederhana untuk mengatur document.title dan <meta name="description"> per halaman.
 * Membersihkan atau mengembalikan nilai lama saat unmount.
 */
export function usePageMeta(title?: string, description?: string) {
  useEffect(() => {
    const prevTitle = document.title;
    if (title) {
      document.title = `${title} — Crave Pay`;
    }

    let metaDesc = document.querySelector('meta[name="description"]');
    const created = !metaDesc;
    if (!metaDesc && description) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    const prevDesc = metaDesc?.getAttribute("content") || "";
    if (description && metaDesc) {
      metaDesc.setAttribute("content", description);
    }

    return () => {
      document.title = prevTitle;
      if (metaDesc) {
        if (created && metaDesc.parentNode) {
          metaDesc.parentNode.removeChild(metaDesc);
        } else if (prevDesc) {
          metaDesc.setAttribute("content", prevDesc);
        }
      }
    };
  }, [title, description]);
}
