import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Scale,
  Sparkles,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Link, useNavigate } from "react-router-dom";
import { CATALOG_PRODUCTS } from "../data/site";
import { useCommerce } from "../store/CommerceContext";
import { ProductCard } from "./ProductCard";

export function CompareTray() {
  const { compareIds, toggleCompare } = useCommerce();
  const products = CATALOG_PRODUCTS.filter((product) =>
    compareIds.includes(product.id),
  );
  return (
    <AnimatePresence>
      {products.length > 0 && (
        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-4 left-4 right-4 z-[55] mx-auto flex max-w-2xl items-center gap-3 border border-black bg-white/95 p-3 shadow-2xl backdrop-blur-xl sm:left-1/2 sm:right-auto sm:w-[min(92vw,680px)] sm:-translate-x-1/2"
          aria-label={`${products.length} comparison selections`}
        >
          <div className="hidden h-10 w-10 place-items-center bg-black text-white sm:grid">
            <Scale className="h-4 w-4" />
          </div>
          <div className="flex min-w-0 flex-1 gap-2">
            {products.map((product) => (
              <button
                key={product.id}
                onClick={() => toggleCompare(product.id)}
                className="group relative h-11 w-10 overflow-hidden border border-black"
                aria-label={`Remove ${product.name}`}
              >
                <img
                  src={product.image}
                  alt=""
                  className="h-full w-full object-cover"
                />
                <span className="absolute inset-0 grid place-items-center bg-black/75 text-white opacity-0 group-hover:opacity-100">
                  <X className="h-3 w-3" />
                </span>
              </button>
            ))}
            <span className="self-center font-label-caps text-[9px] uppercase text-black/50">
              {products.length}/3 selected
            </span>
          </div>
          <Link
            to="/compare"
            className="flex items-center gap-2 rounded-full bg-black px-5 py-3 font-label-caps text-[9px] font-bold uppercase text-white"
          >
            Compare <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

export function RecentlyViewed({ excludeId }: { excludeId?: string }) {
  const { recentlyViewedIds } = useCommerce();
  const products = useMemo(
    () =>
      recentlyViewedIds
        .filter((id) => id !== excludeId)
        .map((id) => CATALOG_PRODUCTS.find((item) => item.id === id))
        .filter(Boolean)
        .slice(0, 4),
    [excludeId, recentlyViewedIds],
  );
  if (!products.length) return null;
  return (
    <section className="mx-auto max-w-[1440px] border-t border-black px-5 py-20 md:px-10">
      <div className="mb-9 grid gap-4 md:grid-cols-[1fr_420px] md:items-end">
        <div>
          <p className="font-label-caps text-[10px] uppercase tracking-[.26em] text-black/50">
            Stored on this device
          </p>
          <h2 className="mt-2 font-display-xl text-4xl font-black uppercase md:text-6xl">
            Still in consideration
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-black/55">
          Pieces you inspected recently, kept close so you can continue the
          decision without rebuilding the search.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product, index) => (
          <ProductCard key={product!.id} product={product!} index={index} />
        ))}
      </div>
    </section>
  );
}

const steps = [
  [
    "/shop",
    "Discover",
    "Build the shortlist",
    "Search by category, audience, collection, and the weight you want to wear.",
  ],
  [
    "/products/urban-uniform-earth-hoodie",
    "Inspect",
    "Read the garment",
    "Compare fit, fabric, measurements, colour, care, and live variant availability.",
  ],
  [
    "/cart",
    "Convert",
    "Review the complete decision",
    "Adjust the rotation, apply a member code, and see delivery before checkout.",
  ],
  [
    "/account/orders",
    "Retain",
    "Stay after the order",
    "Track fulfillment, revisit details, and keep saved pieces in one account.",
  ],
  [
    "/admin",
    "Operate",
    "Run the collection",
    "Continue into the protected operations concept for catalog, orders, and editorial.",
  ],
] as const;

export function DemoGuide() {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (localStorage.getItem("hoodie-guide-seen")) return;
    const timer = window.setTimeout(() => setOpen(true), 1000);
    return () => clearTimeout(timer);
  }, []);
  const close = () => {
    setOpen(false);
    localStorage.setItem("hoodie-guide-seen", "true");
  };
  const current = steps[step];
  const visit = () => {
    navigate(current[0]);
    if (step < steps.length - 1) setStep((value) => value + 1);
    else close();
  };
  return (
    <div className="fixed bottom-5 right-5 z-[54]">
      <AnimatePresence mode="wait">
        {open ? (
          <motion.aside
            key="panel"
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            role="dialog"
            aria-label="Guided Hoodie demo"
            className="w-[min(calc(100vw-2.5rem),380px)] border border-black bg-[#faf9f9]/95 p-5 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex justify-between">
              <p className="flex items-center gap-2 font-label-caps text-[9px] font-bold uppercase tracking-[.22em]">
                <Sparkles className="h-4 w-4" /> Guided walkthrough
              </p>
              <button onClick={close} aria-label="Close walkthrough">
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-6 font-label-caps text-[9px] uppercase text-black/45">
              0{step + 1} / 05 · {current[1]}
            </p>
            <h2 className="mt-2 font-display-xl text-2xl font-black uppercase">
              {current[2]}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-black/55">
              {current[3]}
            </p>
            <div className="mt-6 flex gap-2">
              <button
                disabled={step === 0}
                onClick={() => setStep((value) => Math.max(0, value - 1))}
                aria-label="Previous step"
                className="grid h-11 w-11 place-items-center rounded-full border border-black disabled:opacity-25"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={visit}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-black px-5 py-3 font-label-caps text-[9px] font-bold uppercase text-white"
              >
                Open this flow <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.aside>
        ) : (
          <motion.button
            key="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 rounded-full border border-black bg-white px-4 py-3 font-label-caps text-[9px] font-bold uppercase shadow-xl"
          >
            <Sparkles className="h-4 w-4" /> Demo tour
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
