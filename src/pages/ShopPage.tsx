import React, { useMemo } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { PageIntro } from "../components/PageIntro";
import { ProductCard } from "../components/ProductCard";
import { CATALOG_PRODUCTS, COLLECTIONS } from "../data/site";

export default function ShopPage({
  collectionSlug,
}: {
  collectionSlug?: string;
}) {
  const [params, setParams] = useSearchParams();
  const collection = COLLECTIONS.find((item) => item.slug === collectionSlug);
  const products = useMemo(() => {
    const q = (params.get("q") || "").toLowerCase();
    const category = params.get("category") || "ALL";
    const audience = params.get("audience") || "";
    const sort = params.get("sort") || "featured";
    let result = CATALOG_PRODUCTS.filter(
      (item) =>
        (!collection || item.collection === collection.name) &&
        (!q ||
          [item.name, item.description, item.collection, item.fit]
            .join(" ")
            .toLowerCase()
            .includes(q)) &&
        (category === "ALL" ||
          item.category === category ||
          (category === "POPULAR" &&
            ["POPULAR", "BESTSELLER"].includes(item.tag || ""))) &&
        (!audience ||
          item.targetAudience === audience ||
          item.targetAudience === "UNISEX"),
    );
    if (sort === "price-low")
      result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "price-high")
      result = [...result].sort((a, b) => b.price - a.price);
    if (sort === "new") result = [...result].reverse();
    return result;
  }, [collection, params]);
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    value && value !== "ALL" ? next.set(key, value) : next.delete(key);
    setParams(next);
  };
  return (
    <main>
      <PageIntro
        eyebrow={collection?.code || "Complete catalogue / 08 pieces"}
        title={collection?.name || "Find your uniform"}
        copy={
          collection?.copy ||
          "Start with weight, fit, and purpose. Every garment includes the information needed to choose once and wear repeatedly."
        }
      />
      <section className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 md:py-16">
        <div className="grid gap-3 border-y border-black py-5 md:grid-cols-[1fr_auto_auto] md:items-center">
          <label className="relative">
            <span className="sr-only">Search catalogue</span>
            <Search className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2" />
            <input
              value={params.get("q") || ""}
              onChange={(e) => update("q", e.target.value)}
              placeholder="Search by name, fabric, or fit"
              className="w-full bg-transparent py-3 pl-7 font-label-caps text-[10px] uppercase outline-none"
            />
          </label>
          <label className="flex items-center gap-3 border-t border-black pt-3 md:border-l md:border-t-0 md:pl-5 md:pt-0">
            <SlidersHorizontal className="h-4 w-4" />
            <span className="sr-only">Audience</span>
            <select
              value={params.get("audience") || ""}
              onChange={(e) => update("audience", e.target.value)}
              className="bg-transparent py-3 font-label-caps text-[10px] font-bold uppercase outline-none"
            >
              <option value="">All bodies</option>
              <option>MEN</option>
              <option>WOMEN</option>
              <option>CHILDREN</option>
            </select>
          </label>
          <label className="border-t border-black pt-3 md:border-l md:border-t-0 md:pl-5 md:pt-0">
            <span className="sr-only">Sort products</span>
            <select
              value={params.get("sort") || "featured"}
              onChange={(e) => update("sort", e.target.value)}
              className="bg-transparent py-3 font-label-caps text-[10px] font-bold uppercase outline-none"
            >
              <option value="featured">Curated order</option>
              <option value="new">Newest first</option>
              <option value="price-low">Price low–high</option>
              <option value="price-high">Price high–low</option>
            </select>
          </label>
        </div>
        <div className="my-8 flex flex-wrap gap-2">
          {["ALL", "HOODIE", "CAPS & BAGS", "OUTWEARS", "SHOES", "POPULAR"].map(
            (value) => (
              <button
                key={value}
                onClick={() => update("category", value)}
                className={`rounded-full border border-black px-5 py-2 font-label-caps text-[9px] font-bold uppercase ${(params.get("category") || "ALL") === value ? "bg-black text-white" : "hover:bg-black hover:text-white"}`}
              >
                {value}
              </button>
            ),
          )}
        </div>
        <div className="mb-7 flex justify-between border-b border-black/20 pb-3 font-label-caps text-[9px] uppercase text-black/45">
          <span>{products.length} documented pieces</span>
          <span>Demo inventory · local state</span>
        </div>
        {products.length ? (
          <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="border border-black p-10 text-center">
            <h2 className="font-display-xl text-3xl font-black uppercase">
              No piece matches this system
            </h2>
            <p className="mt-3 text-sm text-black/50">
              Clear a filter or search with a broader material, fit, or
              category.
            </p>
            <button
              onClick={() => setParams({})}
              className="mt-6 rounded-full bg-black px-6 py-3 font-label-caps text-[9px] font-bold uppercase text-white"
            >
              Reset catalogue
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
