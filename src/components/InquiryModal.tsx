import React, { useState } from "react";
import { X, Send, CheckCircle2 } from "lucide-react";

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitInquiry: (name: string, email: string, message: string) => void;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  onClose,
  onSubmitInquiry,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !message) return;
    onSubmitInquiry(name, email, message);
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setName("");
      setEmail("");
      setMessage("");
      onClose();
    }, 2000);
  };

  return (
    <div
      id="inquiry-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="inquiry-modal-panel"
        className="bg-white border border-black max-w-lg w-full p-8 shadow-[0_25px_60px_rgba(0,0,0,0.35)] relative animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 border border-black rounded-full w-8 h-8 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 cursor-pointer hover:scale-110 active:scale-90"
        >
          <X className="w-4 h-4" />
        </button>

        <h3 className="font-display-xl text-[24px] font-black uppercase tracking-tight text-black mb-2">
          CUSTOMER INQUIRIES
        </h3>
        <p className="font-label-caps text-[11px] text-neutral-600 mb-6 uppercase tracking-wider">
          FOR WHOLESALE, SIZING QUESTIONS, OR ORDER SUPPORT, SEND US A MESSAGE.
        </p>

        {sent ? (
          <div className="py-12 flex flex-col items-center justify-center text-center gap-3 animate-fadeIn">
            <CheckCircle2 className="w-12 h-12 text-black stroke-[1.5] animate-pulseSoft" />
            <h4 className="font-display-xl text-[18px] font-bold uppercase">
              INQUIRY TRANSMITTED
            </h4>
            <p className="font-label-caps text-[11px] text-neutral-600">
              OUR TEAM RESPONDS WITHIN 24 BUSINESS HOURS.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="font-label-caps text-[10px] uppercase tracking-widest text-black block mb-1 font-semibold">
                YOUR NAME
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="ALEX MERCER"
                className="w-full border border-black/30 p-3 font-label-caps text-[12px] uppercase focus:outline-none focus:border-black transition-colors"
              />
            </div>

            <div>
              <label className="font-label-caps text-[10px] uppercase tracking-widest text-black block mb-1 font-semibold">
                EMAIL ADDRESS *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ALEX@EXAMPLE.COM"
                className="w-full border border-black/30 p-3 font-label-caps text-[12px] uppercase focus:outline-none focus:border-black transition-colors"
              />
            </div>

            <div>
              <label className="font-label-caps text-[10px] uppercase tracking-widest text-black block mb-1 font-semibold">
                MESSAGE / INQUIRY *
              </label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="DETAIL YOUR SIZING, COLLABORATION, OR SHIPPING INQUIRY..."
                className="w-full border border-black/30 p-3 font-label-caps text-[12px] uppercase focus:outline-none focus:border-black resize-none transition-colors"
              />
            </div>

            <button
              type="submit"
              className="bg-black text-white py-3.5 mt-2 font-nav-link text-[12px] font-bold tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-neutral-800 transition-all duration-300 shadow-md hover:shadow-xl hover:scale-[1.01] active:scale-95 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>SEND INQUIRY</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
