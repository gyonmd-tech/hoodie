import React from "react";

interface EditorialCategoriesProps {
  onSelectCategoryLook: (categoryName: string) => void;
}

export const EditorialCategories: React.FC<EditorialCategoriesProps> = ({
  onSelectCategoryLook,
}) => {
  return (
    <section
      id="editorial-categories-section"
      className="max-w-[1440px] mx-auto w-full px-5 md:px-10 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14"
    >
      {/* 01 SWEATSHIRT */}
      <div
        id="category-spotlight-sweatshirt"
        onClick={() => onSelectCategoryLook("SWEATSHIRT")}
        className="flex flex-col gap-6 group cursor-pointer"
      >
        <div className="aspect-[4/5] overflow-hidden bg-[#EFE8E2] flex items-center justify-center border border-black/10 transition-all duration-700 shadow-md group-hover:shadow-2xl">
          <img
            alt="Sweatshirt Category Editorial"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
            src="https://lh3.googleusercontent.com/aida/AEtjO1Uo0bDzO9HfukwCdlG_DiIvsjTr2ZWf8uMFikDC4qwM5SfR6NLqQTTUSaXaXV1F9sSIDART335ZPamyvzdLJlo-j4B43tB_NZ1ji-51H37SZcBMPs_vmnkeyFH6zZgxi0-zlR0ywjbQLiQHvGUpXSs4iMCYFo6jL1kcS3nEuoTkNNyqI1nOZKnX8RqbsNnTgq3gQUR1MyFA6ZGKcsepzZp4Vz7ER5DZ8gluK68rwqhM5iCp7xKLB1WN7A"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="flex items-center gap-6">
          <span className="font-black text-6xl md:text-7xl leading-none tracking-tighter font-display-xl select-none text-black transition-transform duration-500 group-hover:-translate-y-1">
            01
          </span>
          <div className="flex flex-col gap-1.5">
            <span className="font-bold uppercase text-[22px] md:text-[24px] tracking-widest font-display-xl text-black relative w-fit after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-black group-hover:after:w-full after:transition-all after:duration-300">
              SWEATSHIRT
            </span>
            <p className="text-[#666666] text-[10px] md:text-[11px] font-label-caps uppercase tracking-[0.15em] leading-relaxed">
              PREMIUM QUALITY FABRIC ENGINEERED FOR MAXIMUM COMFORT AND
              DURABILITY IN URBAN ENVIRONMENTS.
            </p>
          </div>
        </div>
      </div>

      {/* 02 ATHLETIC */}
      <div
        id="category-spotlight-athletic"
        onClick={() => onSelectCategoryLook("ATHLETIC")}
        className="flex flex-col gap-6 group cursor-pointer"
      >
        <div className="aspect-[4/5] overflow-hidden bg-[#EFE8E2] flex items-center justify-center border border-black/10 transition-all duration-700 shadow-md group-hover:shadow-2xl">
          <img
            alt="Athletic Category Editorial"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
            src="https://lh3.googleusercontent.com/aida/AEtjO1W7rV0-Vr_EjQX2p0U5svBC7XPZN2gR2VYFWPOE9kD1tqxp1Dni-VmzLn4tOTIU83So-eYb7thlUDJEy6zonuBpMXMevthClZkqukflQXkrdKgMLJ9PYgJNJzZqcCI0dMIyKpU8SSU5c6flBovfWBCOe8WIR_hqMGE38ol2uvdYsBcNeJDnRIIDEVcaFPIuua8d2ESWLxxmvJfIkkga4_GA3IgyMFvKc8veKv26VnubMZZR0jABCJ1fbA"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="flex items-center gap-6">
          <span className="font-black text-6xl md:text-7xl leading-none tracking-tighter font-display-xl select-none text-black transition-transform duration-500 group-hover:-translate-y-1">
            02
          </span>
          <div className="flex flex-col gap-1.5">
            <span className="font-bold uppercase text-[22px] md:text-[24px] tracking-widest font-display-xl text-black relative w-fit after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-black group-hover:after:w-full after:transition-all after:duration-300">
              ATHLETIC
            </span>
            <p className="text-[#666666] text-[10px] md:text-[11px] font-label-caps uppercase tracking-[0.15em] leading-relaxed">
              TECHNICAL PERFORMANCE MEETS STREETWEAR AESTHETICS FOR THE MODERN
              ACTIVE LIFESTYLE.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
