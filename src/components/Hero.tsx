import React, { useState } from "react";
import { HERO_IMAGES } from "../data/products";

interface HeroProps {
  onDiscoverClick: () => void;
  onSocialClick: (network: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onDiscoverClick,
  onSocialClick,
}) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleNextSlide = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % HERO_IMAGES.length);
      setIsTransitioning(false);
    }, 150);
  };

  const currentHero = HERO_IMAGES[currentSlideIndex];

  return (
    <section
      id="hero-section"
      className="relative w-full max-w-[1440px] mx-auto pt-8 md:pt-12 pb-12 md:pb-16 px-4 sm:px-6 md:px-10 flex flex-col items-center overflow-hidden"
    >
      {/* Top Tagline */}
      <p className="font-nav-link text-[10px] sm:text-[11px] font-bold uppercase text-center mb-3 sm:mb-4 tracking-[0.5em] sm:tracking-[0.6em] z-20 select-none text-black animate-fadeIn">
        HEAVYWEIGHT STREET UNIFORMS // FIELD EDITION 2026
      </p>

      {/* Giant Architectural Masthead - Fully visible, wider than image, commanding */}
      <div className="w-full flex justify-center pointer-events-none z-0 select-none overflow-visible px-2 sm:px-4 mb-[-30px] sm:mb-[-45px] md:mb-[-60px] lg:mb-[-75px]">
        <svg
          viewBox="0 0 1350 200"
          className="w-full h-auto max-w-[1440px] select-none pointer-events-none"
          preserveAspectRatio="xMidYMid meet"
        >
          <text
            x="50%"
            y="78%"
            textAnchor="middle"
            fill="#000000"
            style={{
              fontFamily: "'Anybody', sans-serif",
              fontWeight: 900,
              fontSize: "225px",
              letterSpacing: "-0.035em",
              textTransform: "uppercase",
            }}
          >
            HOODIE
          </text>
        </svg>
      </div>

      {/* Main Editorial Image Card - Wide, centered, and balanced beneath the masthead */}
      <div className="relative z-10 w-full max-w-4xl lg:max-w-5xl h-[360px] sm:h-[440px] md:h-[520px] lg:h-[580px] bg-[#EFEBE6] transition-all duration-700 overflow-visible shadow-2xl border border-black/10 mb-8 sm:mb-10 md:mb-12">
        <img
          key={currentHero.id}
          id="hero-editorial-image"
          src={currentHero.src}
          alt={currentHero.caption}
          className={`w-full h-full object-cover object-top mix-blend-multiply transition-all duration-700 ease-out ${
            isTransitioning
              ? "opacity-40 scale-102 filter blur-[1px]"
              : "opacity-100 scale-100 filter blur-0"
          }`}
          referrerPolicy="no-referrer"
        />

        {/* Lookbook Badge / Indicator in Top Right */}
        <div className="absolute top-3.5 sm:top-4 right-3.5 sm:right-4 bg-black text-white font-label-caps text-[9.5px] sm:text-[10px] px-3 sm:px-3.5 py-1.5 tracking-widest uppercase z-20 shadow-lg border border-white/20 transition-all duration-300">
          <span className="font-bold">
            {currentSlideIndex + 1} / {HERO_IMAGES.length}
          </span>{" "}
          // {currentHero.season}
        </div>

        {/* Floating Interactive Action Box */}
        <div
          id="hero-floating-box"
          className="absolute -bottom-4 -left-2 sm:-left-3 md:-left-5 bg-white py-3.5 sm:py-4 px-5 sm:px-6 flex flex-col gap-2.5 sm:gap-3 w-52 sm:w-64 shadow-2xl z-20 rounded-none border border-black transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_32px_rgba(0,0,0,0.18)] group/box"
        >
          <button
            id="hero-swipe-btn"
            onClick={handleNextSlide}
            className="flex justify-between items-center font-nav-link text-[12px] sm:text-[13px] md:text-[14px] font-bold text-black hover:opacity-80 transition-all duration-200 cursor-pointer text-left w-full active:scale-95 group/btn"
          >
            <span>NEXT FIELD STUDY</span>
            <span className="text-[16px] sm:text-[18px] leading-none transition-transform duration-300 group-hover/btn:translate-x-1.5">
              ⟶
            </span>
          </button>

          <div className="w-full h-px bg-black/80 transition-all duration-300 group-hover/box:bg-black"></div>

          <button
            id="hero-discover-now-btn"
            onClick={onDiscoverClick}
            className="font-nav-link text-[13px] sm:text-[14px] md:text-[15px] text-[#737373] hover:text-black font-bold uppercase tracking-widest text-left transition-all duration-300 cursor-pointer hover:tracking-[0.14em] active:scale-95"
          >
            BUILD YOUR UNIFORM
          </button>
        </div>
      </div>

      {/* Social Links Row */}
      <div className="flex flex-wrap justify-center gap-6 sm:gap-10 md:gap-16 mt-6 md:mt-8 mb-6 md:mb-12 font-nav-link text-[10px] sm:text-[11px] md:text-[12px] font-bold tracking-[0.35em] sm:tracking-[0.45em] text-black">
        {["INSTAGRAM", "TELEGRAM", "FACEBOOK", "TWITTER"].map((social) => (
          <button
            key={social}
            id={`hero-social-${social.toLowerCase()}`}
            onClick={() => onSocialClick(social)}
            className="hover:text-[#5e5f5c] transition-all duration-300 cursor-pointer relative py-1 hover:scale-105 active:scale-95 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-black hover:after:w-full after:transition-all after:duration-300"
          >
            {social}
          </button>
        ))}
      </div>
    </section>
  );
};
