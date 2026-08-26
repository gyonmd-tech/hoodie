import React from "react";
import { ArrowUpRight, Heart, Plus, Scale } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Product } from "../types";
import { formatPrice } from "../data/site";
import { useCommerce } from "../store/CommerceContext";

export function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const commerce = useCommerce();
  const saved = commerce.wishlistIds.includes(product.id);
  const compared = commerce.compareIds.includes(product.id);
  const compareDisabled = commerce.compareIds.length >= 3 && !compared;
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.2) }}
      className="group"
    >
      <div className="relative aspect-[4/5] overflow-hidden border border-black bg-[#ebe5d9]">
        <Link
          to={`/products/${product.slug || product.id}`}
          aria-label={`Inspect ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
          />
        </Link>
        <div className="absolute left-3 top-3 bg-white/90 px-3 py-1 font-label-caps text-[9px] font-bold uppercase tracking-widest backdrop-blur-sm">
          {product.tag || product.collection || product.category}
        </div>
        <div className="absolute right-3 top-3 flex gap-1.5">
          <CardAction
            label={compared ? "Remove from comparison" : "Compare piece"}
            active={compared}
            disabled={compareDisabled}
            onClick={() => commerce.toggleCompare(product.id)}
            icon={Scale}
          />
          <CardAction
            label={saved ? "Remove from wishlist" : "Save piece"}
            active={saved}
            onClick={() => commerce.toggleWishlist(product.id)}
            icon={Heart}
            fill={saved}
          />
          <CardAction
            label={`Quick add ${product.name}`}
            active
            onClick={() => commerce.addToCart(product)}
            icon={Plus}
          />
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between bg-black px-3 py-2 text-white opacity-0 transition-all duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
          <span className="font-label-caps text-[9px] uppercase tracking-widest">
            {product.fit || "Documented fit"}
          </span>
          <ArrowUpRight className="h-4 w-4" />
        </div>
      </div>
      <Link
        to={`/products/${product.slug || product.id}`}
        className="mt-4 flex items-start justify-between gap-4"
      >
        <div>
          <h3 className="font-display-xl text-lg font-black uppercase leading-tight group-hover:underline">
            {product.name}
          </h3>
          <p className="mt-1 font-label-caps text-[9px] uppercase tracking-widest text-black/45">
            {product.collection || product.category} · {product.targetAudience}
          </p>
        </div>
        <p className="shrink-0 font-label-caps text-xs font-bold">
          {formatPrice(product.price)}
        </p>
      </Link>
    </motion.article>
  );
}

function CardAction({
  label,
  active,
  disabled = false,
  onClick,
  icon: Icon,
  fill = false,
}: {
  label: string;
  active: boolean;
  disabled?: boolean;
  onClick: () => void;
  icon: React.ElementType;
  fill?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={disabled ? "Compare up to three pieces" : label}
      className={`grid h-9 w-9 place-items-center rounded-full border border-black transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${active ? "bg-black text-white" : "bg-white/90 text-black hover:bg-black hover:text-white"}`}
    >
      <Icon className={`h-3.5 w-3.5 ${fill ? "fill-current" : ""}`} />
    </button>
  );
}
