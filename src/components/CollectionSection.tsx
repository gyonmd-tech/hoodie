import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Product } from "../types";

interface CollectionSectionProps {
  products: Product[];
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  onProductClick: (product: Product) => void;
}

export const CollectionSection: React.FC<CollectionSectionProps> = ({
  products,
  activeCategory,
  onSelectCategory,
  onProductClick,
}) => {
  const categories = [
    "HOODIE",
    "CAPS & BAGS",
    "OUTWEARS",
    "SHOES",
    "POPULAR",
  ] as const;

  return (
    <section
      id="our-collection-section"
      className="max-w-[1440px] mx-auto px-5 md:px-10 py-16 md:py-24 flex flex-col items-center"
    >
      {/* Massive Heading */}
      <h2
        id="collection-title-heading"
        className="font-display-xl text-[48px] sm:text-[64px] md:text-[90px] lg:text-[110px] leading-none font-black uppercase tracking-tighter text-center mb-6 w-full break-words text-black transition-transform duration-500 hover:scale-[1.005]"
      >
        OUR COLLECTION
      </h2>

      {/* Editorial Description Paragraph */}
      <div className="flex flex-col items-center max-w-2xl mb-12 text-center px-4">
        <p className="font-label-caps text-[11px] sm:text-[12px] leading-relaxed text-[#333333] tracking-widest uppercase mb-2">
          ARCHITECTURAL STREETWEAR ENGINEERED FROM PREMIUM 480 GSM CUSTOM-MILLED
          COTTON.
        </p>
        <p className="font-label-caps text-[10px] sm:text-[11px] text-[#777777] tracking-[0.2em] uppercase">
          PRECISION PROPORTIONED FOR DROPPED SHOULDERS, MINIMAL SEAMING, AND
          TIMELESS URBAN DRAPE.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-16">
        {categories.map((cat) => {
          const isSelected = activeCategory === cat;
          return (
            <button
              key={cat}
              id={`collection-filter-${cat.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
              onClick={() => onSelectCategory(cat)}
              className={`border border-black rounded-full px-6 sm:px-8 py-2 font-label-caps text-[11px] sm:text-[12px] tracking-widest uppercase transition-all duration-300 cursor-pointer hover:scale-105 active:scale-95 ${
                isSelected
                  ? "bg-black text-white shadow-lg"
                  : "bg-transparent text-black hover:bg-black hover:text-white"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* 4-Card Grid with 1px border lines */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-black divide-y sm:divide-y-0 sm:divide-x divide-black w-full shadow-md">
        {products.map((product) => (
          <div
            key={product.id}
            id={`product-card-${product.id}`}
            onClick={() => onProductClick(product)}
            className="relative group aspect-[4/5] p-5 flex flex-col justify-between overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl"
            style={{ backgroundColor: product.bgColor || "#EBE5D9" }}
          >
            {/* Top Price Tag & Action Button */}
            <div className="flex justify-between items-start z-10 relative">
              <span className="font-label-caps text-[12px] font-bold bg-[#faf9f9]/90 backdrop-blur-sm border border-black px-2.5 py-1 select-none shadow-xs group-hover:bg-black group-hover:text-white transition-colors duration-300">
                $ {product.price.toFixed(2)}
              </span>

              <button
                aria-label={`View ${product.name}`}
                className="border border-black rounded-full w-8 h-8 flex items-center justify-center hover:bg-black hover:text-white bg-[#faf9f9]/90 backdrop-blur-sm transition-all duration-300 cursor-pointer group-hover:rotate-45 group-hover:scale-110 shadow-xs"
              >
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300" />
              </button>
            </div>

            {/* Product Image */}
            <div className="absolute inset-0 w-full h-full pt-10 z-0 flex items-center justify-center overflow-hidden">
              <img
                src={product.image}
                alt={product.alt || product.name}
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Bottom Floating Title on Hover */}
            <div className="relative z-10 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              <div className="bg-black/90 text-white font-label-caps text-[10px] px-3 py-1.5 backdrop-blur-md tracking-wider uppercase truncate shadow-lg">
                {product.name}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
