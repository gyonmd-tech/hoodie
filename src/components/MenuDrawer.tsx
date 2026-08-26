import React from "react";
import {
  X,
  ArrowUpRight,
  Sparkles,
  MapPin,
  Phone,
  Instagram,
  Globe,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCategory: (cat: string) => void;
  onSelectAudience: (aud: string) => void;
  onOpenInquiry: () => void;
}

export const MenuDrawer: React.FC<MenuDrawerProps> = ({
  isOpen,
  onClose,
  onSelectCategory,
  onSelectAudience,
  onOpenInquiry,
}) => {
  const navigate = useNavigate();
  if (!isOpen) return null;

  return (
    <div
      id="main-menu-drawer-backdrop"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex transition-opacity animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="main-menu-drawer-panel"
        className="bg-black text-white w-full max-w-lg h-full flex flex-col justify-between p-8 sm:p-12 overflow-y-auto border-r border-white/20 shadow-[0_0_60px_rgba(0,0,0,0.5)] animate-slideRight"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/20 pb-6">
          <span className="font-display-xl text-[24px] font-black uppercase tracking-tighter">
            HOODIE // NAVIGATION
          </span>
          <button
            id="menu-drawer-close-btn"
            onClick={onClose}
            className="border border-white/40 rounded-full w-9 h-9 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300 cursor-pointer hover:scale-110 active:scale-90"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Navigation Links */}
        <div className="flex flex-col gap-6 my-8">
          <span className="font-label-caps text-[10px] text-neutral-400 uppercase tracking-widest">
            COLLECTIONS & SECTIONS
          </span>

          <nav className="flex flex-col gap-3 font-display-xl text-[28px] sm:text-[34px] font-black uppercase tracking-tight">
            {[
              {
                label: "ALL HOODIES",
                action: () => onSelectCategory("HOODIE"),
              },
              {
                label: "CAPS & BAGS",
                action: () => onSelectCategory("CAPS & BAGS"),
              },
              {
                label: "OUTERWEAR",
                action: () => onSelectCategory("OUTWEARS"),
              },
              { label: "FOOTWEAR", action: () => onSelectCategory("SHOES") },
              {
                label: "WINTER SYSTEM 04",
                action: () => navigate("/collections/winter-system-04"),
              },
              { label: "LOOKBOOK INDEX", action: () => navigate("/lookbook") },
              { label: "FIELD JOURNAL", action: () => navigate("/journal") },
              {
                label: "OUR WORKING PRINCIPLES",
                action: () => navigate("/about"),
              },
            ].map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  item.action();
                  onClose();
                }}
                className="text-left flex items-center justify-between group hover:text-neutral-300 transition-all duration-300 cursor-pointer py-1.5 hover:translate-x-2"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-6 h-6 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
              </button>
            ))}
          </nav>

          {/* Audience Filter Pills */}
          <div className="pt-6 border-t border-white/20">
            <span className="font-label-caps text-[10px] text-neutral-400 uppercase tracking-widest block mb-3">
              SHOP BY SEGMENT
            </span>
            <div className="flex flex-wrap gap-2">
              {["MEN", "WOMEN", "CHILDREN", "POPULAR"].map((aud) => (
                <button
                  key={aud}
                  onClick={() => {
                    onSelectAudience(aud);
                    onClose();
                  }}
                  className="border border-white/50 px-4 py-2 font-nav-link text-[11px] font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300 rounded-full hover:scale-105 active:scale-95 cursor-pointer"
                >
                  {aud}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer info & inquiries */}
        <div className="border-t border-white/20 pt-6 flex flex-col gap-4">
          <div className="flex items-center justify-between text-neutral-400 font-label-caps text-[11px]">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>JAKARTA // DIGITAL STUDIO</span>
            </div>
            <button
              onClick={() => {
                navigate("/contact");
                onClose();
              }}
              className="text-white hover:underline uppercase transition-all duration-200 cursor-pointer"
            >
              STUDIO CONTACT
            </button>
          </div>

          <div className="text-[10px] font-label-caps text-neutral-500 uppercase">
            © HOODIE STREETWEAR & EDITORIAL CO. ALL RIGHTS RESERVED.
          </div>
        </div>
      </div>
    </div>
  );
};
