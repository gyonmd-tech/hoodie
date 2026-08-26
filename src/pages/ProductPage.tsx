import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  Bell,
  Check,
  Heart,
  Minus,
  Plus,
  Scale,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { RecentlyViewed } from "../components/CommerceEnhancements";
import { CATALOG_PRODUCTS, formatPrice } from "../data/site";
import { useCommerce } from "../store/CommerceContext";

export default function ProductPage() {
  const { slug } = useParams();
  const product = CATALOG_PRODUCTS.find(
    (item) => item.slug === slug || item.id === slug,
  );
  const commerce = useCommerce();
  const [image, setImage] = useState(0);
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  useEffect(() => {
    if (product) {
      setSize(
        product.sizes.find((value) => (product.stock?.[value] ?? 1) > 0) ||
          product.sizes[0],
      );
      setColor(product.colors[0]?.name || "Default");
      setImage(0);
      commerce.recordView(product.id);
    }
  }, [product?.id]);
  if (!product) return <Navigate to="/404" replace />;
  const inStock = (product.stock?.[size] ?? 1) > 0;
  const saved = commerce.wishlistIds.includes(product.id);
  const compared = commerce.compareIds.includes(product.id);
  const alertKey = `${product.id}:${size}`;
  const related = CATALOG_PRODUCTS.filter(
    (item) =>
      item.id !== product.id &&
      (item.collection === product.collection ||
        item.category === product.category),
  ).slice(0, 4);
  return (
    <main>
      <section className="mx-auto max-w-[1440px] px-5 py-10 md:px-10 md:py-16">
        <Link
          to="/shop"
          className="mb-8 inline-flex items-center gap-2 font-label-caps text-[9px] font-bold uppercase"
        >
          <ArrowLeft className="h-4 w-4" /> Return to catalogue
        </Link>
        <div className="grid gap-10 lg:grid-cols-[1.12fr_.88fr] lg:gap-16">
          <div>
            <div className="aspect-[4/5] overflow-hidden border border-black bg-[#ebe5d9]">
              <img
                src={product.images?.[image] || product.image}
                alt={`${product.name}, view ${image + 1}`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {product.images?.map((src, index) => (
                <button
                  key={src}
                  onClick={() => setImage(index)}
                  aria-label={`Show view ${index + 1}`}
                  className={`aspect-square overflow-hidden border ${image === index ? "border-2 border-black" : "border-black/25"}`}
                >
                  <img
                    src={src}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="font-label-caps text-[10px] font-bold uppercase tracking-[.25em] text-black/45">
              {product.collection} / {product.sku}
            </p>
            <h1 className="mt-4 font-display-xl text-5xl font-black uppercase leading-[.9] md:text-7xl">
              {product.name}
            </h1>
            <div className="mt-6 flex items-center justify-between border-y border-black py-4">
              <p className="font-label-caps text-xl font-bold">
                {formatPrice(product.price)}
              </p>
              <span className="font-label-caps text-[9px] uppercase text-black/45">
                Taxes included · demo price
              </span>
            </div>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-black/65">
              {product.description}
            </p>
            <p className="mt-3 font-label-caps text-[10px] font-bold uppercase">
              Fit / {product.fit}
            </p>
            <fieldset className="mt-8">
              <legend className="mb-3 font-label-caps text-[9px] font-bold uppercase tracking-wider">
                01 / Select size
              </legend>
              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map((value) => {
                  const available = (product.stock?.[value] ?? 1) > 0;
                  return (
                    <button
                      key={value}
                      onClick={() => setSize(value)}
                      className={`border border-black px-3 py-3 font-label-caps text-[10px] font-bold ${size === value ? "bg-black text-white" : ""} ${!available ? "bg-black/5 text-black/30 line-through" : ""}`}
                    >
                      {value}
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 flex justify-between font-label-caps text-[8px] uppercase text-black/45">
                <Link to="/size-guide" className="underline">
                  Read size guide
                </Link>
                <span>
                  {inStock
                    ? `${product.stock?.[size] ?? "In"} ready to dispatch`
                    : "Restock registration available"}
                </span>
              </div>
            </fieldset>
            <fieldset className="mt-7">
              <legend className="mb-3 font-label-caps text-[9px] font-bold uppercase tracking-wider">
                02 / Select colour · {color}
              </legend>
              <div className="flex gap-3">
                {product.colors.map((value) => (
                  <button
                    key={value.name}
                    title={value.name}
                    aria-label={`Select ${value.name}`}
                    onClick={() => setColor(value.name)}
                    className={`h-10 w-10 rounded-full border-2 p-1 ${color === value.name ? "border-black" : "border-transparent"}`}
                  >
                    <span
                      className="block h-full w-full rounded-full border border-black/20"
                      style={{ backgroundColor: value.hex }}
                    />
                  </button>
                ))}
              </div>
            </fieldset>
            {inStock ? (
              <div className="mt-8 flex gap-2">
                <div className="flex items-center border border-black">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    aria-label="Decrease quantity"
                    className="p-4"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-8 text-center font-label-caps text-xs">
                    {quantity}
                  </span>
                  <button
                    onClick={() =>
                      setQuantity(
                        Math.min(product.stock?.[size] || 9, quantity + 1),
                      )
                    }
                    aria-label="Increase quantity"
                    className="p-4"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <button
                  onClick={() =>
                    commerce.addToCart(product, size, color, quantity)
                  }
                  className="flex-1 bg-black px-5 py-4 font-label-caps text-[10px] font-bold uppercase text-white"
                >
                  Add to rotation · {formatPrice(product.price * quantity)}
                </button>
              </div>
            ) : (
              <button
                onClick={() => commerce.toggleStockAlert(product.id, size)}
                className="mt-8 flex w-full items-center justify-center gap-2 border border-black bg-black px-5 py-4 font-label-caps text-[10px] font-bold uppercase text-white"
              >
                <Bell className="h-4 w-4" />
                {commerce.stockAlertIds.includes(alertKey)
                  ? "Restock request saved"
                  : "Notify when this size returns"}
              </button>
            )}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                onClick={() => commerce.toggleWishlist(product.id)}
                className="flex items-center justify-center gap-2 border border-black px-4 py-3 font-label-caps text-[9px] font-bold uppercase"
              >
                <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
                {saved ? "Saved" : "Save piece"}
              </button>
              <button
                onClick={() => commerce.toggleCompare(product.id)}
                className="flex items-center justify-center gap-2 border border-black px-4 py-3 font-label-caps text-[9px] font-bold uppercase"
              >
                <Scale className="h-4 w-4" />
                {compared ? "Comparing" : "Compare"}
              </button>
            </div>
            <dl className="mt-8 divide-y divide-black border-y border-black">
              {[
                ["Construction", product.materials],
                ["Reference measurements", product.measurements],
                ["Care system", product.care],
              ].map(([term, values]) => (
                <div
                  key={term as string}
                  className="grid gap-2 py-5 sm:grid-cols-[160px_1fr]"
                >
                  <dt className="font-label-caps text-[9px] font-bold uppercase">
                    {term}
                  </dt>
                  <dd className="text-sm leading-relaxed text-black/55">
                    {(values as string[])?.join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 grid grid-cols-2 gap-3 font-label-caps text-[8px] uppercase text-black/50">
              <span className="flex items-center gap-2">
                <Truck className="h-4 w-4" /> Dispatch in 1–2 days
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" /> 14-day fit exchange
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="border-t border-black bg-[#eeeae4] px-5 py-20 md:px-10">
        <div className="mx-auto max-w-[1440px]">
          <p className="font-label-caps text-[10px] uppercase tracking-[.25em] text-black/45">
            Same system, different role
          </p>
          <h2 className="mt-3 font-display-xl text-4xl font-black uppercase md:text-6xl">
            Build around this piece
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item, index) => (
              <ProductCard key={item.id} product={item} index={index} />
            ))}
          </div>
        </div>
      </section>
      <RecentlyViewed excludeId={product.id} />
    </main>
  );
}
