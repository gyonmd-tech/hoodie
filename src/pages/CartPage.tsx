import React, { useState } from "react";
import { ArrowRight, Minus, Plus, Trash2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { PageIntro } from "../components/PageIntro";
import { formatPrice } from "../data/site";
import { useCommerce } from "../store/CommerceContext";

export default function CartPage() {
  const commerce = useCommerce();
  const navigate = useNavigate();
  const [code, setCode] = useState(commerce.promo || "");
  const [message, setMessage] = useState("");
  const rate = commerce.promo === "UNIFORM15" ? 0.15 : commerce.promo ? 0.1 : 0;
  const discount = commerce.subtotal * rate;
  const shipping = commerce.subtotal >= 75 || !commerce.items.length ? 0 : 8;
  const total = commerce.subtotal - discount + shipping;
  return (
    <main>
      <PageIntro
        eyebrow={`Bag / ${commerce.cartCount.toString().padStart(2, "0")} units`}
        title="Review the rotation"
        copy="Confirm every size, colour, and quantity before checkout. Your bag is stored locally so this frontend demo remains continuous between visits."
      />
      <section className="mx-auto grid max-w-[1440px] gap-10 px-5 py-16 md:px-10 lg:grid-cols-[1fr_390px]">
        <div className="divide-y divide-black border-y border-black">
          {commerce.items.length ? (
            commerce.items.map((item) => (
              <article
                key={`${item.product.id}-${item.size}-${item.color}`}
                className="grid grid-cols-[100px_1fr] gap-5 py-6 sm:grid-cols-[140px_1fr_auto]"
              >
                <Link
                  to={`/products/${item.product.slug}`}
                  className="aspect-[4/5] overflow-hidden border border-black"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="h-full w-full object-cover"
                  />
                </Link>
                <div>
                  <Link
                    to={`/products/${item.product.slug}`}
                    className="font-display-xl text-2xl font-black uppercase leading-tight hover:underline"
                  >
                    {item.product.name}
                  </Link>
                  <p className="mt-2 font-label-caps text-[9px] uppercase text-black/45">
                    {item.size} · {item.color}
                  </p>
                  <div className="mt-5 inline-flex items-center border border-black">
                    <button
                      onClick={() =>
                        commerce.updateQuantity(
                          item.product.id,
                          item.size,
                          item.color,
                          -1,
                        )
                      }
                      aria-label="Decrease"
                      className="p-2"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center font-label-caps text-[10px]">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        commerce.updateQuantity(
                          item.product.id,
                          item.size,
                          item.color,
                          1,
                        )
                      }
                      aria-label="Increase"
                      className="p-2"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <div className="col-span-2 flex items-end justify-between sm:col-span-1 sm:flex-col">
                  <p className="font-label-caps text-sm font-bold">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>
                  <button
                    onClick={() =>
                      commerce.removeItem(
                        item.product.id,
                        item.size,
                        item.color,
                      )
                    }
                    className="flex items-center gap-2 font-label-caps text-[8px] uppercase text-black/45 hover:text-black"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Remove
                  </button>
                </div>
              </article>
            ))
          ) : (
            <div className="py-16 text-center">
              <h2 className="font-display-xl text-4xl font-black uppercase">
                The bag is intentionally empty
              </h2>
              <p className="mt-3 text-sm text-black/50">
                Begin with one reliable piece, then build the rotation around
                it.
              </p>
              <Link
                to="/shop"
                className="mt-7 inline-flex rounded-full bg-black px-6 py-3 font-label-caps text-[9px] font-bold uppercase text-white"
              >
                Open catalogue
              </Link>
            </div>
          )}
        </div>
        <aside className="h-fit border border-black bg-[#eeeae4] p-6 lg:sticky lg:top-32">
          <h2 className="font-display-xl text-3xl font-black uppercase">
            Order frame
          </h2>
          <dl className="mt-6 space-y-3 border-y border-black py-5 text-sm">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>{formatPrice(commerce.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Member adjustment</dt>
              <dd>−{formatPrice(discount)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Delivery estimate</dt>
              <dd>{shipping ? formatPrice(shipping) : "Included"}</dd>
            </div>
            <div className="flex justify-between border-t border-black pt-4 font-bold">
              <dt>Estimated total</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setMessage(
                commerce.applyPromo(code)
                  ? "Code applied to this demo order."
                  : "That demo code is not active.",
              );
            }}
            className="mt-6"
          >
            <label className="font-label-caps text-[9px] font-bold uppercase">
              Member / press code
            </label>
            <div className="mt-2 flex">
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Try HOODIE10"
                className="min-w-0 flex-1 border border-r-0 border-black bg-transparent px-3 py-3 font-label-caps text-[9px] uppercase outline-none"
              />
              <button className="border border-black px-4 font-label-caps text-[9px] font-bold uppercase">
                Apply
              </button>
            </div>
            {message && (
              <p className="mt-2 text-xs text-black/50" role="status">
                {message}
              </p>
            )}
          </form>
          <button
            disabled={!commerce.items.length}
            onClick={() => navigate("/checkout")}
            className="mt-6 flex w-full items-center justify-center gap-2 bg-black px-5 py-4 font-label-caps text-[10px] font-bold uppercase text-white disabled:opacity-25"
          >
            Continue securely <ArrowRight className="h-4 w-4" />
          </button>
          <p className="mt-4 text-center font-label-caps text-[8px] uppercase leading-relaxed text-black/40">
            Demo only · no payment will be processed
          </p>
        </aside>
      </section>
    </main>
  );
}
