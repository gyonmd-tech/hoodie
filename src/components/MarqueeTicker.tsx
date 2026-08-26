import React from "react";

export const MarqueeTicker: React.FC = () => {
  const text =
    "HEAVYWEIGHT COTTON ARCHIVES • GLOBAL EXPRESS DISPATCH • PRECISION CRAFTED SILHOUETTES • AUTUMN / WINTER DROP • ";
  const repeated = Array(8).fill(text).join(" ");

  return (
    <div
      id="infinite-marquee-banner"
      className="w-full border-y border-black/80 py-3.5 bg-white overflow-hidden select-none mask-marquee"
    >
      <div className="marquee-track font-label-caps text-[10px] sm:text-[11px] text-[#777777] tracking-[0.25em] font-semibold uppercase hover:text-black transition-colors duration-300">
        <span className="pr-12">{repeated}</span>
        <span className="pr-12">{repeated}</span>
      </div>
    </div>
  );
};
