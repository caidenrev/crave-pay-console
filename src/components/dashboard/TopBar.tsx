import { Link } from "react-router-dom";
import { Mail, PlusCircle } from "lucide-react";
import { BrandLogoIcon } from "../art";
import { AvatarStack } from "../avatars";
import { NAV_ITEMS } from "./constants";
import { roundIconBtn } from "./styles";
import type { DashboardState } from "./useDashboard";

/**
 * Bar atas berbentuk L: logo + menu tab, lalu baris avatar tim dan tombol cepat.
 * Bentuk L (melebar ke kolom tengah) hanya mulai xl; di bawahnya bar selebar
 * kolom kiri supaya tidak menimpa kartu di kolom tengah.
 */
export function TopBar({ d }: { d: DashboardState }) {
  return (
    <div className={`relative ${d.guide.open ? "z-[75]" : "z-20"}`}>
      <div className="bg-white rounded-t-[24px] rounded-r-[24px] xl:w-[638px] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 card-shadow relative">
        <Link to="/" className="flex items-center gap-2.5 pr-2">
          <BrandLogoIcon />
          <span className="text-[18px] font-extrabold tracking-tight text-[#0F172A]">Crave Pay</span>
        </Link>

        <nav className="flex items-center gap-0.5 flex-wrap xl:flex-nowrap" aria-label="Menu utama">
          {NAV_ITEMS.map((item) => {
            const isActive = d.activeNav === item;
            // tab yang sedang dijelaskan panduan disorot
            const guided = d.guide.open && isActive;
            return (
              <button
                key={item}
                onClick={() => d.setActiveNav(item)}
                aria-current={isActive ? "page" : undefined}
                className={`px-3 py-2 rounded-[11px] text-[13px] whitespace-nowrap transition-all duration-150 cursor-pointer ${guided ? "ring-4 ring-[#2D3FE7]/30" : ""} ${
                  isActive
                    ? "bg-[#2D3FE7] text-white font-semibold shadow-[0_4px_12px_rgba(45,63,231,0.3)]"
                    : "text-[#334155] hover:text-[#0F172A] hover:bg-[#F3F6FA] font-medium"
                }`}
              >
                {item}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="bg-white rounded-b-[24px] rounded-tr-[24px] xl:rounded-tr-none w-full pt-3 pb-4 px-5 flex items-center justify-between card-shadow relative">
        <svg className="hidden xl:block absolute -top-[1px] -right-[24px] w-[25px] h-[25px] pointer-events-none text-white" viewBox="0 0 25 25" fill="none" aria-hidden="true">
          <path d="M0 0 H25 C11 0 0 11 0 25 V0 Z" fill="currentColor" />
        </svg>

        <button
          className="flex items-center cursor-pointer"
          title={d.team.members ? `${d.team.members.length} anggota tim · kelola tim` : "Kelola tim"}
          onClick={() => d.setActiveNav("Tim")}
        >
          {/* anggota tim asli; sebelum dimuat, avatar pengguna sendiri */}
          <AvatarStack seeds={d.team.members?.length ? d.team.members.map((m) => m.user_id) : [d.user.id]} />
          <div className="w-8 h-8 rounded-full bg-[#22C55E] border-2 border-white -ml-2.5 flex items-center justify-center text-[11.5px] font-extrabold text-[#0F172A]">
            {d.team.members ? d.team.members.length : "·"}
          </div>
        </button>

        <div className="flex items-center gap-2.5">
          <button onClick={() => d.setIsNotifOpen((v) => !v)} title="Pemberitahuan" className={roundIconBtn}>
            <Mail className="w-4 h-4 stroke-[1.8]" />
          </button>
          <button onClick={d.togglePlusAction} title={d.plusTitle} aria-label={d.plusTitle} className={roundIconBtn}>
            <PlusCircle className="w-4 h-4 stroke-[1.8]" />
          </button>
        </div>
      </div>
    </div>
  );
}
