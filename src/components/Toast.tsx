import React from "react";
import { CheckCircle2, Info, X } from "lucide-react";

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div
      id="global-toast-notification"
      className="fixed bottom-6 right-6 z-50 bg-black text-white px-5 py-3.5 border border-white/80 flex items-center gap-3 shadow-[0_12px_36px_rgba(0,0,0,0.4)] animate-slideUpFade font-label-caps text-[11px] uppercase tracking-wider backdrop-blur-md"
    >
      <CheckCircle2 className="w-4 h-4 text-white shrink-0 animate-pulseSoft" />
      <span className="font-semibold">{message}</span>
      <button
        onClick={onClose}
        className="ml-3 text-neutral-400 hover:text-white transition-colors cursor-pointer hover:scale-110 active:scale-90"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
