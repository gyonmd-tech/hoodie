import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { CartDrawer } from "../components/CartDrawer";
import { MenuDrawer } from "../components/MenuDrawer";
import { InquiryModal } from "../components/InquiryModal";
import { Toast } from "../components/Toast";
import { CompareTray, DemoGuide } from "../components/CommerceEnhancements";
import { useCommerce } from "../store/CommerceContext";

export function StoreLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const commerce = useCommerce();
  const reduceMotion = useReducedMotion();
  const params = new URLSearchParams(location.search);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (location.hash)
      requestAnimationFrame(() =>
        document
          .querySelector(location.hash)
          ?.scrollIntoView({ behavior: "smooth" }),
      );
    else window.scrollTo({ top: 0, behavior: "instant" });
    document.getElementById("main-content")?.focus({ preventScroll: true });
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow =
      cartOpen || menuOpen || inquiryOpen ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCartOpen(false);
        setMenuOpen(false);
        setInquiryOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [cartOpen, menuOpen, inquiryOpen]);

  const shop = (key: "category" | "audience" | "q", value: string) => {
    const next = new URLSearchParams(
      location.pathname === "/shop" ? location.search : "",
    );
    value ? next.set(key, value) : next.delete(key);
    navigate(`/shop${next.toString() ? `?${next}` : ""}`);
  };

  return (
    <div className="min-h-screen bg-[#faf9f9] text-black">
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-black px-5 py-3 font-label-caps text-[10px] font-bold uppercase text-white transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Navbar
        onOpenMenu={() => setMenuOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onOpenUser={() => navigate("/account")}
        cartItems={commerce.items}
        searchQuery={params.get("q") || ""}
        onSearchChange={(value) => shop("q", value)}
        activeCategory={params.get("category") || "ALL"}
        onSelectCategory={(value) => shop("category", value)}
        activeAudience={params.get("audience") || ""}
        onSelectAudience={(value) => shop("audience", value)}
      />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          id="main-content"
          key={location.pathname}
          tabIndex={-1}
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -7 }}
          transition={{ duration: reduceMotion ? 0 : 0.28 }}
          className="outline-none"
        >
          <Outlet />
        </motion.div>
      </AnimatePresence>
      <Footer
        onSelectAudience={(value) => shop("audience", value)}
        onOpenInquiry={() => setInquiryOpen(true)}
        onExploreNew={() => navigate("/collections/core-uniforms")}
      />
      <CompareTray />
      <DemoGuide />
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={commerce.items}
        onUpdateQuantity={commerce.updateQuantity}
        onRemoveItem={commerce.removeItem}
        onCheckout={() => {
          setCartOpen(false);
          navigate("/checkout");
        }}
      />
      <MenuDrawer
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onSelectCategory={(value) => shop("category", value)}
        onSelectAudience={(value) => shop("audience", value)}
        onOpenInquiry={() => setInquiryOpen(true)}
      />
      <InquiryModal
        isOpen={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
        onSubmitInquiry={(name, email) => {
          setToast(`Inquiry held for ${name || email}`);
          setInquiryOpen(false);
        }}
      />
      <Toast message={toast} onClose={() => setToast(null)} />
    </div>
  );
}
