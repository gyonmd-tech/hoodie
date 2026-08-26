import React, { useState } from "react";
import {
  Menu,
  User,
  ShoppingBag,
  ChevronDown,
  Search,
  X,
  Check,
} from "lucide-react";
import { CartItem } from "../types";
import { Link, useNavigate } from "react-router-dom";

interface NavbarProps {
  onOpenMenu: () => void;
  onOpenCart: () => void;
  onOpenUser: () => void;
  cartItems: CartItem[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
  onSelectAudience: (audience: string) => void;
  activeAudience: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenMenu,
  onOpenCart,
  onOpenUser,
  cartItems,
  searchQuery,
  onSearchChange,
  activeCategory,
  onSelectCategory,
  onSelectAudience,
  activeAudience,
}) => {
  const navigate = useNavigate();
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [newProductOpen, setNewProductOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const totalCartCount = cartItems.reduce(
    (acc, item) => acc + item.quantity,
    0,
  );

  const categories = [
    { label: "ALL COLLECTIONS", value: "ALL" },
    { label: "HOODIES & SWEATERS", value: "HOODIE" },
    { label: "CAPS & BAGS", value: "CAPS & BAGS" },
    { label: "OUTERWEAR & JACKETS", value: "OUTWEARS" },
    { label: "FOOTWEAR", value: "SHOES" },
  ];

  const newDrops = [
    {
      title: "WINTER SYSTEM 04",
      code: "WS04",
      path: "/collections/winter-system-04",
    },
    {
      title: "WEIGHT & SPACE LOOKBOOK",
      code: "LB06",
      path: "/lookbook/weight-and-space",
    },
    {
      title: "WHY FABRIC WEIGHT MATTERS",
      code: "JN08",
      path: "/journal/why-fabric-weight-matters",
    },
  ];

  return (
    <nav
      id="main-navigation"
      className="bg-[#faf9f9]/90 backdrop-blur-xl text-[#000000] flex flex-col w-full py-4 max-w-[1440px] mx-auto sticky top-0 z-50 border-b border-black/10 transition-all duration-300 shadow-[0_2px_12px_rgba(0,0,0,0.03)]"
    >
      <div className="flex flex-col w-full px-5 md:px-10 gap-4 md:gap-5">
        {/* Top Row */}
        <div className="flex items-center justify-between w-full relative">
          {/* Left Menu Button */}
          <div className="flex items-center">
            <button
              id="nav-menu-toggle-btn"
              onClick={onOpenMenu}
              aria-label="Open Navigation Menu"
              className="border border-[#7e7576]/30 rounded-full w-10 h-10 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 cursor-pointer group active:scale-90 hover:shadow-md"
            >
              <Menu className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
            </button>
          </div>

          {/* Centered Brand Logo */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <Link
              id="nav-brand-logo"
              to="/"
              className="font-display-xl text-[26px] sm:text-[30px] md:text-[34px] leading-none font-black uppercase tracking-tighter text-black select-none hover:tracking-normal transition-all duration-500 inline-block"
            >
              HOODIE
            </Link>
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2.5">
            <button
              id="nav-user-profile-btn"
              onClick={onOpenUser}
              aria-label="User Account"
              className="border border-[#7e7576]/30 rounded-full w-10 h-10 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 cursor-pointer active:scale-90 group hover:shadow-md"
            >
              <User className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
            </button>

            <button
              id="nav-shopping-cart-btn"
              onClick={onOpenCart}
              aria-label="Shopping Cart"
              className="relative border border-[#7e7576]/30 rounded-full w-10 h-10 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 cursor-pointer active:scale-90 group hover:shadow-md"
            >
              <ShoppingBag className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
              {totalCartCount > 0 && (
                <span
                  id="cart-items-counter-badge"
                  className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-mono font-bold w-5 h-5 rounded-full flex items-center justify-center border border-white animate-pulseSoft shadow-sm"
                >
                  {totalCartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Bottom Row - Category Buttons and Search */}
        <div className="flex items-center justify-center gap-8 lg:gap-12 w-full hidden md:flex pb-1">
          <div className="flex items-center gap-3 relative">
            {/* Categories Dropdown */}
            <div className="relative">
              <button
                id="nav-categories-dropdown-btn"
                onClick={() => {
                  setCategoriesOpen(!categoriesOpen);
                  setNewProductOpen(false);
                }}
                className={`border border-[#7e7576]/30 rounded-full px-4 py-1.5 font-label-caps text-[11px] flex items-center gap-1.5 transition-all duration-300 cursor-pointer hover:shadow-sm active:scale-95 ${
                  categoriesOpen ||
                  (activeCategory !== "ALL" && activeCategory !== "")
                    ? "bg-black text-white shadow-md"
                    : "hover:bg-black hover:text-white"
                }`}
              >
                CATEGORIES{" "}
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${categoriesOpen ? "rotate-180" : ""}`}
                />
              </button>

              {categoriesOpen && (
                <div
                  id="nav-categories-dropdown-menu"
                  className="absolute left-0 mt-2 w-56 bg-white/95 backdrop-blur-md border border-black p-2 shadow-2xl z-50 flex flex-col gap-1 animate-slideDownFade"
                >
                  {categories.map((c) => (
                    <button
                      key={c.value}
                      onClick={() => {
                        onSelectCategory(c.value);
                        setCategoriesOpen(false);
                      }}
                      className={`text-left px-3 py-2 text-[11px] font-label-caps tracking-wider flex items-center justify-between hover:bg-black hover:text-white transition-all duration-200 cursor-pointer ${
                        activeCategory === c.value
                          ? "bg-black text-white font-bold"
                          : "text-black"
                      }`}
                    >
                      <span>{c.label}</span>
                      {activeCategory === c.value && (
                        <Check className="w-3.5 h-3.5" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* New Product Dropdown */}
            <div className="relative">
              <button
                id="nav-new-product-dropdown-btn"
                onClick={() => {
                  setNewProductOpen(!newProductOpen);
                  setCategoriesOpen(false);
                }}
                className={`border border-[#7e7576]/30 rounded-full px-4 py-1.5 font-label-caps text-[11px] flex items-center gap-1.5 transition-all duration-300 cursor-pointer hover:shadow-sm active:scale-95 ${
                  newProductOpen
                    ? "bg-black text-white shadow-md"
                    : "hover:bg-black hover:text-white"
                }`}
              >
                LATEST NOTES{" "}
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${newProductOpen ? "rotate-180" : ""}`}
                />
              </button>

              {newProductOpen && (
                <div
                  id="nav-new-drops-dropdown-menu"
                  className="absolute left-0 mt-2 w-72 bg-white/95 backdrop-blur-md border border-black p-2 shadow-2xl z-50 flex flex-col gap-1 animate-slideDownFade"
                >
                  <div className="px-3 py-1 text-[10px] font-label-caps text-neutral-500 uppercase border-b border-neutral-200">
                    CURRENT SYSTEM INDEX
                  </div>
                  {newDrops.map((drop) => (
                    <button
                      key={drop.code}
                      onClick={() => {
                        navigate(drop.path);
                        setNewProductOpen(false);
                      }}
                      className="text-left px-3 py-2.5 text-[11px] font-label-caps hover:bg-black hover:text-white transition-all duration-200 flex justify-between items-center cursor-pointer"
                    >
                      <span>{drop.title}</span>
                      <span className="text-[10px] opacity-60">
                        [{drop.code}]
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Search Input */}
            <div className="relative flex items-center">
              <input
                id="nav-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                placeholder="SEARCH..."
                className={`border border-[#7e7576]/30 rounded-full pl-4 pr-9 py-1.5 font-label-caps text-[11px] bg-transparent focus:outline-none focus:border-black placeholder:text-black/50 transition-all duration-300 ${
                  searchFocused || searchQuery
                    ? "w-64 border-black bg-white shadow-md"
                    : "w-48"
                }`}
              />
              {searchQuery ? (
                <button
                  onClick={() => onSearchChange("")}
                  className="absolute right-3 text-black/60 hover:text-black transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              ) : (
                <Search className="w-3.5 h-3.5 absolute right-3 text-black/50 pointer-events-none transition-opacity" />
              )}
            </div>
          </div>

          {/* Pill Audience Links */}
          <div className="flex items-center gap-2.5 font-nav-link text-[11px] font-bold tracking-widest uppercase">
            {(["MEN", "WOMEN", "CHILDREN", "POPULAR"] as const).map((aud) => {
              const isSelected = activeAudience === aud;
              return (
                <button
                  key={aud}
                  id={`nav-filter-${aud.toLowerCase()}-btn`}
                  onClick={() => onSelectAudience(isSelected ? "" : aud)}
                  className={`border border-[#7e7576]/30 rounded-full px-4 py-1.5 cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 ${
                    isSelected
                      ? "bg-black text-white border-black font-extrabold shadow-md"
                      : "text-black hover:bg-black hover:text-white"
                  }`}
                >
                  {aud}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="flex md:hidden w-full items-center relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="SEARCH PRODUCTS..."
            className="w-full border border-[#7e7576]/30 rounded-full pl-4 pr-10 py-2 font-label-caps text-[11px] bg-white/80 focus:outline-none focus:border-black transition-all shadow-sm"
          />
          <Search className="w-4 h-4 absolute right-3.5 text-black/50" />
        </div>
      </div>
    </nav>
  );
};
