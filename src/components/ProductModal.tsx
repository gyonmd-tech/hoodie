import React, { useState } from "react";
import {
  X,
  Check,
  ShoppingBag,
  ShieldCheck,
  Truck,
  RefreshCw,
} from "lucide-react";
import { Product } from "../types";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes[0] || "M",
  );
  const [selectedColor, setSelectedColor] = useState<string>(
    product.colors[0]?.name || "",
  );

  const handleAdd = () => {
    onAddToCart(product, selectedSize, selectedColor);
    onClose();
  };

  return (
    <div
      id="product-detail-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 md:p-8 animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="product-detail-modal-container"
        className="bg-white border border-black max-w-4xl w-full max-h-[90vh] overflow-y-auto relative grid grid-cols-1 md:grid-cols-2 shadow-[0_25px_60px_rgba(0,0,0,0.35)] animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="product-modal-close-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-white border border-black rounded-full w-9 h-9 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 cursor-pointer hover:scale-110 active:scale-90 shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Image Stage */}
        <div
          className="relative aspect-square md:aspect-auto h-[350px] md:h-full p-6 flex items-center justify-center border-b md:border-b-0 md:border-r border-black overflow-hidden group"
          style={{ backgroundColor: product.bgColor || "#EFEBE6" }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          {product.tag && (
            <span className="absolute top-4 left-4 bg-black text-white font-label-caps text-[10px] px-3 py-1 uppercase tracking-widest shadow-md">
              {product.tag}
            </span>
          )}
        </div>

        {/* Product Details Column */}
        <div className="p-6 md:p-8 flex flex-col justify-between">
          <div className="flex flex-col gap-5">
            <div>
              <div className="flex items-center justify-between font-label-caps text-[11px] text-neutral-500 mb-1">
                <span>CATEGORY // {product.category}</span>
                <span>{product.sku}</span>
              </div>
              <h3 className="font-display-xl text-[24px] md:text-[28px] font-black uppercase tracking-tight text-black leading-tight">
                {product.name}
              </h3>
              <div className="font-label-caps text-[20px] font-bold text-black mt-2">
                $ {product.price.toFixed(2)} USD
              </div>
            </div>

            <p className="font-body-sm text-[13px] text-neutral-700 leading-relaxed">
              {product.description}
            </p>

            {/* Size Selector */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-label-caps text-[11px] font-bold uppercase tracking-widest text-black">
                  SELECT SIZE
                </span>
                <span className="font-label-caps text-[10px] text-neutral-500 underline cursor-pointer hover:text-black transition-colors">
                  SIZE GUIDE
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`border border-black font-label-caps text-[12px] min-w-[48px] py-2 px-3 transition-all duration-200 cursor-pointer active:scale-95 ${
                      selectedSize === size
                        ? "bg-black text-white font-bold shadow-md scale-105"
                        : "bg-white text-black hover:bg-neutral-100"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selector */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <span className="font-label-caps text-[11px] font-bold uppercase tracking-widest text-black block mb-2">
                  COLOR // {selectedColor}
                </span>
                <div className="flex gap-3">
                  {product.colors.map((col) => (
                    <button
                      key={col.name}
                      onClick={() => setSelectedColor(col.name)}
                      title={col.name}
                      className={`w-8 h-8 rounded-full border border-black/40 flex items-center justify-center transition-all duration-300 cursor-pointer ${
                        selectedColor === col.name
                          ? "ring-2 ring-black ring-offset-2 scale-110 shadow-md"
                          : "hover:scale-105"
                      }`}
                      style={{ backgroundColor: col.hex }}
                    >
                      {selectedColor === col.name && (
                        <Check className="w-4 h-4 text-white drop-shadow" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Specifications Specs */}
            <div className="border-t border-black/10 pt-4 grid grid-cols-3 gap-2 font-label-caps text-[10px] text-neutral-600">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-black shrink-0" />
                <span>100% HEAVY COTTON</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-black shrink-0" />
                <span>GLOBAL SHIPPING</span>
              </div>
              <div className="flex items-center gap-1.5">
                <RefreshCw className="w-4 h-4 text-black shrink-0" />
                <span>14-DAY RETURNS</span>
              </div>
            </div>
          </div>

          {/* Add to Bag Button */}
          <div className="mt-8">
            <button
              id="product-modal-add-to-bag-btn"
              onClick={handleAdd}
              className="w-full bg-black text-white border border-black font-nav-link text-[13px] font-bold tracking-widest uppercase py-4 rounded-full flex items-center justify-center gap-3 hover:bg-neutral-800 transition-all duration-300 cursor-pointer shadow-xl hover:shadow-2xl hover:scale-[1.01] active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>ADD TO SHOPPING BAG — ${product.price.toFixed(2)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
