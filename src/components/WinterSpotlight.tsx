import React from "react";

interface WinterSpotlightProps {
  onExploreWinter: () => void;
  onExploreFootwear: () => void;
}

export const WinterSpotlight: React.FC<WinterSpotlightProps> = ({
  onExploreWinter,
  onExploreFootwear,
}) => {
  return (
    <section
      id="full-winters-section"
      className="max-w-[1440px] mx-auto w-full px-5 md:px-10 py-16 md:py-24 flex flex-col items-center"
    >
      {/* Giant FULL WINTERS Title */}
      <h2
        id="full-winters-headline"
        className="font-display-xl text-[56px] sm:text-[80px] md:text-[100px] lg:text-[120px] font-black uppercase tracking-tighter my-8 md:my-16 leading-none text-center text-black select-none transition-transform duration-700 hover:scale-[1.01]"
      >
        FULL WINTERS
      </h2>

      {/* 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center w-full">
        {/* Left Tall Editorial Image */}
        <div
          id="winter-editorial-card"
          onClick={onExploreWinter}
          className="h-[500px] sm:h-[650px] lg:h-[800px] overflow-hidden bg-[#faf9f9] border border-black/10 relative group cursor-pointer shadow-xl"
        >
          <img
            alt="Winter Editorial Lookbook"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
            src="https://lh3.googleusercontent.com/aida/AEtjO1WH6OStyrK-ZC94MWU8GBIAZw_jCwmGzbP_GEQX9rVegIsuphplvSU5FNeK9Sona9EzzFDbjcgwIu2tM--U9ICJNyBRpUYxH9M2aki3IKEyXCeoF8uDZuQG7YdPL3gHiud6feh8dnUfX6HEaQOgcMiLAFnBJTpuyEvjWbrkY96w4O_XrSFBVceCYUd5aNTOj9bGgbSkSqdgd1TkG_t4N7TWX7sYbLCXqWtmUWGIT0OnnLcLoQo_T2Br"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4 bg-black text-white font-label-caps text-[10px] px-3.5 py-1.5 tracking-widest uppercase shadow-md border border-white/20">
            DROP 04 // NOCTURNAL EDITION
          </div>
        </div>

        {/* Right Content & Footwear */}
        <div className="flex flex-col gap-8">
          {/* Footwear Image */}
          <div
            id="winter-footwear-card"
            onClick={onExploreFootwear}
            className="aspect-video overflow-hidden bg-[#faf9f9] border border-black/10 relative group cursor-pointer shadow-lg"
          >
            <img
              alt="Winter Footwear Release"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              src="https://lh3.googleusercontent.com/aida/AEtjO1X5Wul-RqXS8ssNZyGEqnCl24IjPMVX78cVg74zNM_FqkPX2wEXNctdI8L49i4yGZIkSaMbA5ZLeZ_aF6-xbcdnslnSYn8REIWA1q5jJC5bt5xiQ_xy5OMBJIStb_bigzM80db1O9hmyqhtgmCUREsNh6CNb8ZeYEonyQTZePAe_MJdCJHbHOjl1UthdPzFHMw-4l3X4LlEN4emrL2ec28E2HzKPjdvt6-7tKQ90uKLe-R3xVUSIDvt"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-black font-label-caps text-[10px] px-3 py-1 tracking-widest uppercase border border-black shadow-sm">
              FOOTWEAR ARCHIVE
            </div>
          </div>

          {/* Description & Action Button */}
          <div className="flex flex-col gap-6 max-w-md">
            <p className="font-label-caps text-[11px] sm:text-[12px] text-[#666666] uppercase tracking-widest leading-relaxed">
              OUR WINTER SUITE INTRODUCES 520 GSM DOUBLE-KNIT BRUSHED FLEECE
              WITH THERMAL REGULATION AND REINFORCED STRUCTURAL GUSSETS FOR
              HARSH URBAN CLIMATES.
            </p>

            <button
              id="winter-limited-edition-btn"
              onClick={onExploreWinter}
              className="border border-black rounded-full px-8 py-4 font-label-caps text-[11px] sm:text-[12px] tracking-widest hover:bg-black hover:text-white transition-all duration-300 w-fit cursor-pointer uppercase shadow-md hover:shadow-xl hover:scale-105 active:scale-95"
            >
              EXPLORE WINTER DROP 04
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
