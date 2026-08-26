import React, { useState } from "react";
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import { CartItem } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (
    productId: string,
    size: string,
    color: string,
    delta: number,
  ) => void;
  onRemoveItem: (productId: string, size: string, color: string) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}) => {
  const [coupon, setCoupon] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponError, setCouponError] = useState("");

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const discountAmount = (subtotal * appliedDiscount) / 100;
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 7.99;
  const finalTotal = Math.max(
    0,
    subtotal - discountAmount + (items.length > 0 ? shipping : 0),
  );

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      coupon.trim().toUpperCase() === "HOODIE10" ||
      coupon.trim().toUpperCase() === "BRUTALIST"
    ) {
      setAppliedDiscount(15);
      setCouponError("");
    } else {
      setCouponError('Invalid code. Try "HOODIE10"');
    }
  };

  return (
    <div
      id="cart-drawer-overlay"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end transition-opacity duration-300 animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="cart-drawer-panel"
        className="bg-white border-l border-black w-full max-w-md h-full flex flex-col justify-between shadow-[0_0_50px_rgba(0,0,0,0.3)] animate-slideLeft"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-black flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5" />
            <h3 className="font-display-xl text-[20px] font-black uppercase tracking-tight">
              SHOPPING BAG ({items.reduce((s, i) => s + i.quantity, 0)})
            </h3>
          </div>
          <button
            id="cart-close-btn"
            onClick={onClose}
            className="border border-black rounded-full w-8 h-8 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 cursor-pointer hover:scale-110 active:scale-90"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div className="bg-[#FAF9F9] px-6 py-3.5 border-b border-black/10">
          <div className="flex justify-between font-label-caps text-[10px] uppercase tracking-wider mb-2 font-semibold">
            <span>
              {subtotal >= 50
                ? "🎉 FREE WORLDWIDE SHIPPING UNLOCKED!"
                : `ADD $${(50 - subtotal).toFixed(2)} FOR FREE SHIPPING`}
            </span>
            <span>{Math.min(100, Math.round((subtotal / 50) * 100))}%</span>
          </div>
          <div className="w-full bg-neutral-200 h-2 overflow-hidden rounded-full p-[1px]">
            <div
              className="bg-black h-full transition-all duration-700 ease-out rounded-full shadow-sm"
              style={{ width: `${Math.min(100, (subtotal / 50) * 100)}%` }}
            />
          </div>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4 divide-y divide-black/10">
          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-16 text-neutral-500 animate-fadeIn">
              <ShoppingBag className="w-12 h-12 stroke-[1.2] mb-3 text-neutral-400 animate-pulseSoft" />
              <p className="font-display-xl text-[16px] font-bold uppercase tracking-widest text-black">
                YOUR BAG IS EMPTY
              </p>
              <p className="font-label-caps text-[11px] mt-1 text-neutral-500">
                EXPLORE OUR LATEST LOOKBOOK COLLECTIONS.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.product.id}-${item.size}-${item.color}`}
                className="pt-4 first:pt-0 flex gap-4 items-start transition-all duration-300"
              >
                {/* Thumbnail */}
                <div
                  className="w-20 h-24 border border-black/20 shrink-0 p-1 flex items-center justify-center shadow-xs transition-transform duration-300 hover:scale-105"
                  style={{ backgroundColor: item.product.bgColor || "#EFEBE6" }}
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover mix-blend-multiply"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between h-24">
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="font-display-xl text-[13px] font-bold uppercase tracking-tight text-black line-clamp-1">
                        {item.product.name}
                      </h4>
                      <button
                        onClick={() =>
                          onRemoveItem(item.product.id, item.size, item.color)
                        }
                        className="text-neutral-400 hover:text-black transition-all duration-200 hover:scale-110 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="font-label-caps text-[10px] text-neutral-500 mt-0.5">
                      SIZE: {item.size} {item.color && `// ${item.color}`}
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    {/* Quantity controls */}
                    <div className="flex items-center border border-black rounded-xs overflow-hidden">
                      <button
                        onClick={() =>
                          onUpdateQuantity(
                            item.product.id,
                            item.size,
                            item.color,
                            -1,
                          )
                        }
                        className="w-6 h-6 flex items-center justify-center hover:bg-neutral-200 transition-colors cursor-pointer active:bg-black active:text-white"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center font-label-caps text-[11px] font-bold select-none">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          onUpdateQuantity(
                            item.product.id,
                            item.size,
                            item.color,
                            1,
                          )
                        }
                        className="w-6 h-6 flex items-center justify-center hover:bg-neutral-200 transition-colors cursor-pointer active:bg-black active:text-white"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="font-label-caps text-[13px] font-bold text-black">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer / Summary / Checkout */}
        {items.length > 0 && (
          <div className="p-6 border-t border-black bg-white flex flex-col gap-4">
            {/* Promo Code */}
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <input
                type="text"
                placeholder="PROMO CODE (e.g. HOODIE10)"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                className="border border-black/30 px-3 py-1.5 font-label-caps text-[11px] uppercase flex-1 focus:outline-none focus:border-black transition-colors"
              />
              <button
                type="submit"
                className="bg-black text-white font-label-caps text-[10px] px-4 py-1.5 uppercase hover:bg-neutral-800 transition-all duration-200 tracking-wider cursor-pointer active:scale-95 shadow-sm"
              >
                APPLY
              </button>
            </form>
            {couponError && (
              <p className="text-red-600 font-label-caps text-[10px] animate-fadeIn">
                {couponError}
              </p>
            )}
            {appliedDiscount > 0 && (
              <p className="text-green-700 font-label-caps text-[10px] font-bold animate-fadeIn">
                ✨ 15% DISCOUNT APPLIED SUCCESSFULLY
              </p>
            )}

            {/* Calculations */}
            <div className="flex flex-col gap-1.5 font-label-caps text-[11px] border-t border-black/10 pt-3">
              <div className="flex justify-between text-neutral-600">
                <span>SUBTOTAL</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {appliedDiscount > 0 && (
                <div className="flex justify-between text-green-700 font-bold">
                  <span>DISCOUNT (15%)</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-neutral-600">
                <span>ESTIMATED SHIPPING</span>
                <span>
                  {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between font-bold text-black text-[14px] pt-2 border-t border-black">
                <span>TOTAL</span>
                <span>${finalTotal.toFixed(2)} USD</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              id="cart-checkout-proceed-btn"
              onClick={onCheckout}
              className="w-full bg-black text-white py-4 rounded-full font-nav-link text-[13px] font-bold tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-neutral-800 transition-all duration-300 cursor-pointer shadow-xl hover:shadow-2xl hover:scale-[1.01] active:scale-95 group"
            >
              <span>CHECKOUT NOW</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
