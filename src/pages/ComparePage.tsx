import React from "react";
import { Link } from "react-router-dom";
import { PageIntro } from "../components/PageIntro";
import { CATALOG_PRODUCTS, formatPrice } from "../data/site";
import { useCommerce } from "../store/CommerceContext";

export default function ComparePage() {
  const commerce = useCommerce();
  const products = commerce.compareIds
    .map((id) => CATALOG_PRODUCTS.find((item) => item.id === id))
    .filter(Boolean);
  return (
    <main>
      <PageIntro
        eyebrow="Decision tool / up to 03 pieces"
        title="Compare the construction"
        copy="Put fit, weight, material, availability, and care beside each other. A useful comparison should remove doubt—not add specifications for their own sake."
      />
      <section className="mx-auto max-w-[1440px] overflow-x-auto px-5 py-16 md:px-10">
        {products.length ? (
          <div
            className="grid min-w-[760px] border-l border-t border-black"
            style={{
              gridTemplateColumns: `160px repeat(${products.length}, minmax(200px, 1fr))`,
            }}
          >
            <Cell label="Piece" strong />
            {products.map((item) => (
              <div
                key={item!.id}
                className="border-b border-r border-black p-4"
              >
                <img
                  src={item!.image}
                  alt={item!.name}
                  className="aspect-[4/5] w-full object-cover"
                />
                <Link
                  to={`/products/${item!.slug}`}
                  className="mt-4 block font-display-xl text-xl font-black uppercase leading-tight hover:underline"
                >
                  {item!.name}
                </Link>
                <button
                  onClick={() => commerce.toggleCompare(item!.id)}
                  className="mt-3 font-label-caps text-[8px] uppercase underline"
                >
                  Remove
                </button>
              </div>
            ))}
            <Cell label="Price" strong />
            {products.map((item) => (
              <Cell key={item!.id} label={formatPrice(item!.price)} />
            ))}
            <Cell label="Fit" strong />
            {products.map((item) => (
              <Cell key={item!.id} label={item!.fit || "Documented fit"} />
            ))}
            <Cell label="Construction" strong />
            {products.map((item) => (
              <Cell
                key={item!.id}
                label={item!.materials?.join(" · ") || "—"}
              />
            ))}
            <Cell label="Sizes" strong />
            {products.map((item) => (
              <Cell key={item!.id} label={item!.sizes.join(" / ")} />
            ))}
            <Cell label="Care" strong />
            {products.map((item) => (
              <Cell key={item!.id} label={item!.care?.join(" · ") || "—"} />
            ))}
            <Cell label="Action" strong />
            {products.map((item) => (
              <div
                key={item!.id}
                className="border-b border-r border-black p-4"
              >
                <button
                  onClick={() => commerce.addToCart(item!)}
                  className="w-full bg-black px-4 py-3 font-label-caps text-[9px] font-bold uppercase text-white"
                >
                  Quick add
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="border border-black p-12 text-center">
            <h2 className="font-display-xl text-4xl font-black uppercase">
              Nothing on the table yet
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-black/55">
              Use the scale icon on a product card to compare up to three
              pieces.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-flex rounded-full bg-black px-6 py-3 font-label-caps text-[9px] font-bold uppercase text-white"
            >
              Choose pieces
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}

function Cell({ label, strong = false }: { label: string; strong?: boolean }) {
  return (
    <div
      className={`border-b border-r border-black p-4 ${strong ? "bg-black font-label-caps text-[9px] font-bold uppercase text-white" : "text-sm leading-relaxed text-black/60"}`}
    >
      {label}
    </div>
  );
}
