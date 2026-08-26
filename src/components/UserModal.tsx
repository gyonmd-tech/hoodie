import React, { useState } from "react";
import { X, User, Package, Heart, LogOut, Check } from "lucide-react";

interface UserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const UserModal: React.FC<UserModalProps> = ({
  isOpen,
  onClose,
  onShowToast,
}) => {
  const [activeTab, setActiveTab] = useState<"PROFILE" | "ORDERS" | "WISHLIST">(
    "PROFILE",
  );
  const [name, setName] = useState("HOODIE CLUB MEMBER");
  const [email, setEmail] = useState("collector@hoodie.supply");

  if (!isOpen) return null;

  return (
    <div
      id="user-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="user-modal-panel"
        className="bg-white border border-black max-w-lg w-full p-8 shadow-[0_25px_60px_rgba(0,0,0,0.35)] relative animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 border border-black rounded-full w-8 h-8 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 cursor-pointer hover:scale-110 active:scale-90"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-display-xl text-[18px] font-black shadow-md">
            HC
          </div>
          <div>
            <h3 className="font-display-xl text-[20px] font-black uppercase tracking-tight text-black">
              MEMBER ACCOUNT
            </h3>
            <p className="font-label-caps text-[10px] text-neutral-500 tracking-wider">
              TIER // ARCHIVE VIP ACCESS
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-black mb-6">
          {(["PROFILE", "ORDERS", "WISHLIST"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2.5 font-label-caps text-[11px] uppercase tracking-wider text-center transition-all duration-200 cursor-pointer ${
                activeTab === tab
                  ? "bg-black text-white font-bold shadow-xs"
                  : "text-neutral-600 hover:text-black hover:bg-neutral-100"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        {activeTab === "PROFILE" && (
          <div className="flex flex-col gap-4 font-label-caps text-[11px] animate-fadeIn">
            <div>
              <label className="text-neutral-500 uppercase tracking-widest text-[10px] block mb-1 font-semibold">
                FULL NAME
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-black/30 p-2.5 uppercase focus:outline-none focus:border-black font-label-caps transition-colors"
              />
            </div>
            <div>
              <label className="text-neutral-500 uppercase tracking-widest text-[10px] block mb-1 font-semibold">
                EMAIL ADDRESS
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-black/30 p-2.5 uppercase focus:outline-none focus:border-black font-label-caps transition-colors"
              />
            </div>
            <div className="bg-[#FAF9F9] p-4 border border-black/10 flex flex-col gap-2 mt-2 shadow-xs">
              <span className="font-bold text-black uppercase">
                MEMBERSHIP PRIVILEGES
              </span>
              <ul className="text-neutral-600 text-[10px] space-y-1 list-disc pl-4">
                <li>Early access to Drop 05 Capsule</li>
                <li>Free worldwide courier priority shipping</li>
                <li>Invitations to archival showroom popups</li>
              </ul>
            </div>
            <button
              onClick={() => {
                onShowToast("Profile preferences saved");
                onClose();
              }}
              className="bg-black text-white py-3.5 mt-2 font-nav-link text-[12px] font-bold tracking-widest uppercase hover:bg-neutral-800 transition-all duration-300 cursor-pointer hover:scale-[1.01] active:scale-95 shadow-md"
            >
              SAVE CHANGES
            </button>
          </div>
        )}

        {activeTab === "ORDERS" && (
          <div className="flex flex-col gap-3 font-label-caps text-[11px] animate-fadeIn">
            <div className="border border-black p-4 flex justify-between items-center bg-[#FAF9F9] shadow-xs transition-transform duration-200 hover:-translate-y-0.5">
              <div>
                <div className="font-bold text-black">
                  #ORD-98241 // IN TRANSIT
                </div>
                <div className="text-[10px] text-neutral-500">
                  1x Urban Uniform Earth Hoodie (L)
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] bg-black text-white px-2 py-0.5 uppercase tracking-wider font-bold">
                  SHIPPED
                </span>
                <div className="text-black font-bold mt-1">$14.99</div>
              </div>
            </div>

            <div className="border border-black/20 p-4 flex justify-between items-center transition-transform duration-200 hover:-translate-y-0.5">
              <div>
                <div className="font-bold text-black">
                  #ORD-87103 // DELIVERED
                </div>
                <div className="text-[10px] text-neutral-500">
                  1x Brutalist Caps Trio
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] bg-neutral-200 text-black px-2 py-0.5 uppercase tracking-wider font-bold">
                  COMPLETE
                </span>
                <div className="text-black font-bold mt-1">$24.99</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "WISHLIST" && (
          <div className="flex flex-col gap-3 font-label-caps text-[11px] animate-fadeIn">
            <div className="border border-black p-3.5 flex items-center justify-between transition-transform duration-200 hover:-translate-y-0.5">
              <div className="flex items-center gap-3">
                <Heart className="w-4 h-4 fill-black text-black" />
                <span className="font-bold">
                  Tokyo Skull Graphic Oversize Hoodie
                </span>
              </div>
              <span className="font-bold text-black">$29.99</span>
            </div>
            <div className="border border-black p-3.5 flex items-center justify-between transition-transform duration-200 hover:-translate-y-0.5">
              <div className="flex items-center gap-3">
                <Heart className="w-4 h-4 fill-black text-black" />
                <span className="font-bold">
                  Monochrome Low-Top Court Sneakers
                </span>
              </div>
              <span className="font-bold text-black">$49.99</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
