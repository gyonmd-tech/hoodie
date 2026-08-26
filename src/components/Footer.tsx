import React from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { Link } from "react-router-dom";

interface FooterProps {
  onSelectAudience: (aud: string) => void;
  onOpenInquiry: () => void;
  onExploreNew: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectAudience,
  onOpenInquiry,
  onExploreNew,
}) => {
  return (
    <footer
      id="main-footer"
      className="flex flex-col w-full pt-20 md:pt-24 pb-0 px-5 md:px-10 mt-16 md:mt-24 bg-[#000000] relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto w-full flex flex-col">
        {/* Top Meta Row */}
        <div className="flex flex-col sm:flex-row justify-between items-center w-full font-nav-link text-[11px] tracking-[0.3em] text-[#888888] uppercase mb-12 md:mb-16 gap-4 select-none">
          <span>© HOODIE SUPPLY CO. // ALL RIGHTS RESERVED</span>
          <span>FIELD EDITION // AUTUMN-WINTER 2026</span>
        </div>

        {/* Giant "HOODIE" Backdrop & Pill Chain */}
        <div className="relative flex justify-center items-center w-full z-10 py-6 md:py-0 select-none">
          <h2
            id="footer-giant-backdrop-title"
            className="font-display-xl text-[18vw] md:text-[17vw] font-medium text-[#F4F3F0] leading-none tracking-tight select-none whitespace-nowrap transition-transform duration-700 hover:scale-[1.01]"
          >
            HOODIE
          </h2>

          {/* Staggered Floating Interactive Pill Chain */}
          <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-auto">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-0">
              <button
                id="footer-pill-men"
                onClick={() => onSelectAudience("MEN")}
                className="bg-black border border-white rounded-full px-6 sm:px-10 py-2.5 sm:py-4 text-white font-nav-link text-[12px] sm:text-[14px] font-bold tracking-widest hover:bg-white hover:text-black transition-all duration-300 translate-y-0 relative z-10 cursor-pointer hover:scale-110 shadow-2xl active:scale-95"
              >
                MEN
              </button>

              <button
                id="footer-pill-women"
                onClick={() => onSelectAudience("WOMEN")}
                className="bg-black border border-white rounded-full px-6 sm:px-10 py-2.5 sm:py-4 text-white font-nav-link text-[12px] sm:text-[14px] font-bold tracking-widest hover:bg-white hover:text-black transition-all duration-300 sm:translate-y-3 sm:-ml-6 relative z-20 cursor-pointer hover:scale-110 shadow-2xl active:scale-95"
              >
                WOMEN
              </button>

              <button
                id="footer-pill-children"
                onClick={() => onSelectAudience("CHILDREN")}
                className="bg-black border border-white rounded-full px-6 sm:px-10 py-2.5 sm:py-4 text-white font-nav-link text-[12px] sm:text-[14px] font-bold tracking-widest hover:bg-white hover:text-black transition-all duration-300 sm:-translate-y-1 sm:-ml-6 relative z-30 cursor-pointer hover:scale-110 shadow-2xl active:scale-95"
              >
                CHILDREN
              </button>

              <button
                id="footer-pill-popular"
                onClick={() => onSelectAudience("POPULAR")}
                className="bg-black border border-white rounded-full px-6 sm:px-10 py-2.5 sm:py-4 text-white font-nav-link text-[12px] sm:text-[14px] font-bold tracking-widest hover:bg-white hover:text-black transition-all duration-300 sm:translate-y-4 sm:-ml-6 relative z-40 cursor-pointer hover:scale-110 shadow-2xl active:scale-95"
              >
                POPULAR
              </button>
            </div>
          </div>
        </div>

        {/* Lower Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-8 md:gap-8 w-full -mt-2 md:-mt-8 relative z-0 items-center pb-8 md:pb-0">
          {/* Left Inquiries Trigger */}
          <div className="flex flex-col justify-center order-2 md:order-1 text-center md:text-left items-center md:items-start">
            <p className="font-nav-link text-[11px] text-[#888888] uppercase tracking-widest max-w-[280px] leading-relaxed mb-3">
              FIT GUIDANCE, ORDER SUPPORT, WHOLESALE, PRESS, AND COLLABORATION
              CONTEXT—ROUTED TO THE RIGHT DESK.
            </p>
            <button
              id="footer-contact-inquiry-btn"
              onClick={onOpenInquiry}
              className="font-label-caps text-[11px] text-white border-b border-white pb-1 flex items-center gap-1.5 hover:text-neutral-300 hover:border-neutral-300 transition-all uppercase tracking-widest cursor-pointer hover:translate-x-1"
            >
              <Mail className="w-3.5 h-3.5" /> OPEN THE STUDIO CHANNEL
            </button>
          </div>

          {/* Center Model Lookbook Asset */}
          <div className="flex justify-center w-full max-w-md self-end mx-auto order-1 md:order-2">
            <div className="w-full h-[320px] sm:h-[400px] bg-[#EBE5D9] overflow-hidden flex items-end shadow-2xl border border-white/5">
              <img
                alt="Lookbook Model Back View"
                className="w-full h-full object-cover object-top hover:scale-108 transition-transform duration-700 ease-out"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsANYwfb43fl5yj2Xdf6jwGpiVDpDNPmqYuF6oMVWEjuJnc0YVnLt7qtpZ5QJL3B5Q_78-mwkYvTUDtPGg1ahWI7yCwaPxA0H56117xU0sVGLevzcDVMgQDaHOHuOCjnOrfnAm9nqRqOuFTitsQrftPjp2TJt45fHQryoIflMuavbbm7JJgizMl12ysLtgLoKeXB69kQnBbXDAcoqJ-LeXXI1BBue0MAiO1dHrMDGr2jYhKMpwK2U"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right Action */}
          <div className="flex flex-col justify-center items-center md:items-end order-3">
            <button
              id="footer-new-collection-link"
              onClick={onExploreNew}
              className="font-nav-link text-[12px] text-[#888888] uppercase tracking-widest flex items-center gap-2 hover:text-white transition-all duration-300 cursor-pointer group"
            >
              <span>BUILD A CORE UNIFORM</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
          </div>
        </div>
        <div className="grid gap-8 border-t border-white/20 py-10 text-white sm:grid-cols-2 lg:grid-cols-4">
          <FooterGroup
            title="Discover"
            links={[
              ["Catalogue", "/shop"],
              ["Lookbooks", "/lookbook"],
              ["Field journal", "/journal"],
              ["Working principles", "/about"],
            ]}
          />
          <FooterGroup
            title="Decision support"
            links={[
              ["Size guide", "/size-guide"],
              ["Compare pieces", "/compare"],
              ["Common questions", "/faq"],
              ["Studio contact", "/contact"],
            ]}
          />
          <FooterGroup
            title="After purchase"
            links={[
              ["Member account", "/account"],
              ["Orders", "/account/orders"],
              ["Delivery", "/shipping"],
              ["Returns", "/returns"],
            ]}
          />
          <FooterGroup
            title="Standards"
            links={[
              ["Material direction", "/sustainability"],
              ["Accessibility", "/accessibility"],
              ["Privacy", "/privacy"],
              ["Terms", "/terms"],
            ]}
          />
        </div>
      </div>
    </footer>
  );
};

function FooterGroup({
  title,
  links,
}: {
  title: string;
  links: [string, string][];
}) {
  return (
    <div>
      <p className="font-label-caps text-[9px] font-bold uppercase tracking-[.22em] text-white/35">
        {title}
      </p>
      <div className="mt-4 flex flex-col gap-2">
        {links.map(([label, to]) => (
          <Link
            key={to}
            to={to}
            className="font-nav-link text-sm text-white/65 transition-colors hover:text-white"
          >
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
