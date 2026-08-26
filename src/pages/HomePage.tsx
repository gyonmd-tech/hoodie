import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Hero } from "../components/Hero";
import { MarqueeTicker } from "../components/MarqueeTicker";
import { FeaturedGrid } from "../components/FeaturedGrid";
import { CollectionSection } from "../components/CollectionSection";
import { EditorialCategories } from "../components/EditorialCategories";
import { WinterSpotlight } from "../components/WinterSpotlight";
import { NewsletterSection } from "../components/NewsletterSection";
import { CATALOG_PRODUCTS } from "../data/site";

export default function HomePage() {
  const navigate = useNavigate();
  const [category, setCategory] = useState("HOODIE");
  const products = useMemo(
    () =>
      category === "POPULAR"
        ? CATALOG_PRODUCTS.filter(
            (item) => item.tag === "POPULAR" || item.tag === "BESTSELLER",
          )
        : CATALOG_PRODUCTS.filter((item) => item.category === category),
    [category],
  );
  const goProduct = (id: string) => {
    const item =
      CATALOG_PRODUCTS.find((product) => product.id === id) ||
      CATALOG_PRODUCTS[0];
    navigate(`/products/${item.slug}`);
  };
  const scrollCollection = () =>
    document
      .getElementById("our-collection-section")
      ?.scrollIntoView({ behavior: "smooth" });
  return (
    <main>
      <Hero
        onDiscoverClick={scrollCollection}
        onSocialClick={() => navigate("/contact")}
      />
      <MarqueeTicker />
      <FeaturedGrid
        onExploreItem={(id) =>
          goProduct(
            id === "feat-1" ? "prod-7" : id === "feat-2" ? "prod-5" : "prod-6",
          )
        }
      />
      <CollectionSection
        products={products}
        activeCategory={category}
        onSelectCategory={setCategory}
        onProductClick={(product) => navigate(`/products/${product.slug}`)}
      />
      <EditorialCategories
        onSelectCategoryLook={(name) => {
          navigate(
            `/shop?category=${name === "SWEATSHIRT" ? "HOODIE" : "OUTWEARS"}`,
          );
        }}
      />
      <WinterSpotlight
        onExploreWinter={() => navigate("/collections/winter-system-04")}
        onExploreFootwear={() => goProduct("prod-8")}
      />
      <NewsletterSection
        onSubscribe={(email) =>
          localStorage.setItem("hoodie-newsletter", email)
        }
      />
    </main>
  );
}
