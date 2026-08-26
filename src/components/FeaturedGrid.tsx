import React from "react";
import { EDITORIAL_CARDS } from "../data/products";

interface FeaturedGridProps {
  onExploreItem: (id: string) => void;
}

export const FeaturedGrid: React.FC<FeaturedGridProps> = ({
  onExploreItem,
}) => {
  return (
    <section
      id="featured-editorial-grid-section"
      className="max-w-[1440px] mx-auto px-5 md:px-10 py-16 md:py-24"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 border border-black divide-y md:divide-y-0 md:divide-x divide-black shadow-lg">
        {/* Card 1: Men's Black Graphic Hoodie */}
        <div
          id="featured-card-numb-pain"
          className="relative group aspect-[3/4] p-6 flex flex-col justify-end bg-[#E3DFD9] overflow-hidden cursor-pointer"
          onClick={() => onExploreItem(EDITORIAL_CARDS[0].id)}
        >
          <img
            src={EDITORIAL_CARDS[0].image}
            alt={EDITORIAL_CARDS[0].title}
            className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-700 ease-out group-hover:scale-108"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/30 z-0 transition-opacity duration-500 group-hover:bg-black/45" />

          <div className="relative z-10 text-center mb-14 px-2 transition-transform duration-500 group-hover:-translate-y-1">
            <h3 className="font-headline-md text-[22px] sm:text-[26px] md:text-[28px] text-white leading-tight font-black uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] tracking-tight">
              MEN'S BLACK
              <br />
              NUMB THE PAIN
              <br />
              GRAPHIC PRINTED
              <br />
              OVERSIZED
              <br />
              HOODIES
            </h3>
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 w-full px-6 flex justify-center">
            <button
              id="explore-numb-pain-btn"
              onClick={(e) => {
                e.stopPropagation();
                onExploreItem(EDITORIAL_CARDS[0].id);
              }}
              className="border border-white text-white rounded-full px-8 py-2.5 font-label-caps text-[12px] hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-md bg-black/40 tracking-widest cursor-pointer shadow-lg hover:scale-105 active:scale-95"
            >
              EXPLORE
            </button>
          </div>
        </div>

        {/* Card 2: Minimalist Caps Trio */}
        <div
          id="featured-card-caps-trio"
          className="relative group aspect-[3/4] p-6 flex flex-col justify-end bg-[#D4CFC6] overflow-hidden cursor-pointer"
          onClick={() => onExploreItem(EDITORIAL_CARDS[1].id)}
        >
          <img
            src={EDITORIAL_CARDS[1].image}
            alt={EDITORIAL_CARDS[1].title}
            className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-700 ease-out group-hover:scale-108"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/0 z-0 transition-opacity duration-500 group-hover:bg-black/15" />

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 w-full px-6 flex justify-center">
            <button
              id="explore-caps-btn"
              onClick={(e) => {
                e.stopPropagation();
                onExploreItem(EDITORIAL_CARDS[1].id);
              }}
              className="border border-black text-black rounded-full px-8 py-2.5 font-label-caps text-[12px] hover:bg-black hover:text-white transition-all duration-300 backdrop-blur-md bg-white/50 tracking-widest cursor-pointer shadow-lg hover:scale-105 active:scale-95"
            >
              EXPLORE
            </button>
          </div>
        </div>

        {/* Card 3: Brutalist Canvas Tote */}
        <div
          id="featured-card-tote-bag"
          className="relative group aspect-[3/4] p-6 flex flex-col justify-end bg-[#2B3530] overflow-hidden cursor-pointer"
          onClick={() => onExploreItem(EDITORIAL_CARDS[2].id)}
        >
          <img
            src={EDITORIAL_CARDS[2].image}
            alt={EDITORIAL_CARDS[2].title}
            className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-700 ease-out group-hover:scale-108"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/15 z-0 transition-opacity duration-500 group-hover:bg-black/30" />

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 w-full px-6 flex justify-center">
            <button
              id="explore-tote-btn"
              onClick={(e) => {
                e.stopPropagation();
                onExploreItem(EDITORIAL_CARDS[2].id);
              }}
              className="border border-white text-white rounded-full px-8 py-2.5 font-label-caps text-[12px] hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-md bg-black/40 tracking-widest cursor-pointer shadow-lg hover:scale-105 active:scale-95"
            >
              EXPLORE
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
