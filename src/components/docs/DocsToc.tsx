import React, { useEffect, useState } from "react";
import { DocHeading } from "../../content/docs/types";
import { List } from "lucide-react";

export interface DocsTocProps {
  headings: DocHeading[];
  className?: string;
}

export const DocsToc: React.FC<DocsTocProps> = ({ headings, className = "" }) => {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (headings.length === 0) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      let currentId = headings[0]?.id || "";

      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          // offset 140px from top
          if (scrollY >= top - 140) {
            currentId = h.id;
          }
        }
      }
      setActiveId(currentId);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <div
      className={`hidden xl:block w-[220px] shrink-0 sticky top-24 self-start max-h-[calc(100vh-120px)] overflow-y-auto pr-1 text-[12.5px] ${className}`}
    >
      <div className="flex items-center gap-1.5 font-bold text-slate-400 uppercase tracking-wider text-[11px] mb-3">
        <List className="w-3.5 h-3.5 text-slate-400" />
        <span>Di Halaman Ini</span>
      </div>

      <ul className="space-y-1.5 border-l border-slate-200 pl-3">
        {headings.map((h) => {
          const isActive = activeId === h.id;
          return (
            <li
              key={h.id}
              className={`${h.level === 3 ? "pl-3 text-[11.5px]" : "font-medium"}`}
            >
              <a
                href={`#${h.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById(h.id);
                  if (el) {
                    window.history.replaceState(null, "", `#${h.id}`);
                    el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className={`block py-0.5 transition-colors ${
                  isActive
                    ? "text-[#2D5AA0] font-bold -ml-[13px] pl-2.5 border-l-2 border-[#16325B]"
                    : "text-slate-500 hover:text-[#0F172A]"
                }`}
              >
                {h.text}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
