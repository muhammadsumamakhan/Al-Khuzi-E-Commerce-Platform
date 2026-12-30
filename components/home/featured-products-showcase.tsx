"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, ArrowRight, Check, Eye, Sparkles } from "lucide-react";
import { Product } from "@/types/database";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { formatPrice } from "@/lib/utils";
import { QuickViewModal } from "@/components/products/quick-view-modal";
import { ProductImagePlaceholder } from "@/components/common/image-placeholder";

export function FeaturedProductsShowcase({
  allProducts,
}: {
  allProducts: Product[];
}) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const filterTabs = [
    { id: "all", label: "All Collections" },
    { id: "islamic-topi", label: "Islamic Topi" },
    { id: "tasbih", label: "Tasbih Beads" },
    { id: "attar", label: "Pure Attar" },
  ];

  // Real catalog data only — featured first, then the rest
  const sorted = [...allProducts].sort(
    (a, b) => Number(!!b.is_featured) - Number(!!a.is_featured)
  );
  const filteredProducts = (
    activeCategory === "all"
      ? sorted
      : sorted.filter((p) => p.category?.slug === activeCategory)
  ).slice(0, 5);

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.preventDefault();
    e.stopPropagation();
    const firstVariant =
      product.variants && product.variants.length > 0
        ? product.variants[0]
        : null;
    addItem(product, firstVariant, 1);
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  return (
    <>
      <section className="py-12 sm:py-16 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header: Title on Left, Filter Tabs on Right */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#9C7A45] font-bold">
                Handcrafted Essentials
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#9C7A45] mt-0.5">
                Featured Products
              </h2>
              <p className="text-xs text-[#7A7568] mt-1">
                Pure fragrance, traditional elegance, and blessed craftsmanship.
              </p>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
              {filterTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-4 py-2 rounded-full font-semibold transition-all duration-200 whitespace-nowrap active:scale-95 ${
                    activeCategory === tab.id
                      ? "bg-[#9C7A45] text-white shadow-sm"
                      : "text-[#242424] hover:bg-[#FBF7F0] border border-transparent hover:border-[#EFE4D2]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}

              <Link
                href="/shop"
                className="ml-2 inline-flex items-center gap-1 text-xs font-bold text-[#9C7A45] hover:text-[#876838] transition-colors whitespace-nowrap px-3 py-2 rounded-full hover:bg-[#FBF7F0] active:scale-95"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Grid: up to 5 products + 1 vertical feature card */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
            {filteredProducts.length === 0 && (
              <div className="col-span-2 sm:col-span-2 lg:col-span-5 flex items-center justify-center rounded-xl border border-dashed border-[#EFE4D2] bg-[#FBF7F0] p-10 text-xs text-[#7A7568]">
                No products in this category yet.
              </div>
            )}

            {filteredProducts.map((p) => {
              const isFavorited = isInWishlist(p.id);
              const isAdded = addedIds[p.id];
              const hasSale =
                p.sale_price !== null &&
                p.sale_price !== undefined &&
                p.sale_price < p.base_price;
              const isOutOfStock = p.stock_quantity <= 0;
              const image =
                p.images?.find((img) => img.is_primary)?.image_url ||
                p.images?.[0]?.image_url ||
                "";

              return (
                <div
                  key={p.id}
                  className="bg-white rounded-2xl border border-[#EFE4D2] hover:border-[#D4B98A] p-3.5 flex flex-col justify-between shadow-2xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group relative"
                >
                  {/* Top Badges & Action Icons */}
                  <div className="flex items-center justify-between w-full mb-2">
                    {hasSale ? (
                      <span className="bg-[#9C7A45] text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-2xs">
                        Sale
                      </span>
                    ) : (
                      <span />
                    )}

                    <div className="flex items-center gap-1">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setQuickViewProduct(p);
                        }}
                        className="p-1.5 rounded-full text-[#7A7568] hover:text-[#9C7A45] hover:bg-[#FBF7F0] active:scale-90 transition-all opacity-80 group-hover:opacity-100"
                        aria-label="Quick preview"
                        title="Quick View"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleWishlist(p.id);
                        }}
                        className="p-1.5 rounded-full text-[#7A7568] hover:text-red-500 hover:bg-[#FBF7F0] active:scale-90 transition-all"
                        aria-label="Add to wishlist"
                      >
                        <Heart
                          className={`w-3.5 h-3.5 ${
                            isFavorited
                              ? "fill-red-500 text-red-500"
                              : "text-[#7A7568]"
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Thumbnail Image */}
                  <Link
                    href={`/product/${p.slug}`}
                    className="relative aspect-square w-full rounded-xl overflow-hidden bg-[#FBF7F0] mb-3 border border-[#EFE4D2]/60 block"
                  >
                    {image ? (
                      <Image
                        src={image}
                        alt={p.title}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                        className="object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                      />
                    ) : (
                      <ProductImagePlaceholder label="Upload Photo" />
                    )}
                  </Link>

                  {/* Product Details & Actions */}
                  <div className="space-y-1.5 flex-1 flex flex-col justify-end">
                    <Link
                      href={`/product/${p.slug}`}
                      className="text-xs font-bold text-[#242424] hover:text-[#9C7A45] transition-colors line-clamp-1"
                    >
                      {p.title}
                    </Link>

                    <div className="flex items-baseline gap-1.5 pt-0.5 flex-wrap">
                      <span className="text-xs sm:text-sm font-bold text-[#9C7A45]">
                        {formatPrice(hasSale ? p.sale_price : p.base_price)}
                      </span>
                      {hasSale && (
                        <span className="text-[11px] text-[#8C877D] line-through">
                          {formatPrice(p.base_price)}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={(e) => handleQuickAdd(e, p)}
                      disabled={isOutOfStock}
                      className={`w-full mt-2.5 py-2.5 px-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all duration-200 active:scale-[0.97] shadow-xs ${
                        isOutOfStock
                          ? "bg-[#F5EDE0] text-[#8C877D] cursor-not-allowed"
                          : isAdded
                          ? "bg-emerald-700 text-white"
                          : "bg-gradient-to-r from-[#9C7A45] to-[#876838] hover:from-[#B5935A] hover:to-[#9C7A45] text-white hover:shadow-md"
                      }`}
                    >
                      {isOutOfStock ? (
                        "Sold Out"
                      ) : isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Added
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" /> Add to Cart
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}

            {/* Vertical champagne gold feature banner */}
            <div className="col-span-2 sm:col-span-1 lg:col-span-1 lg:col-start-6 bg-gradient-to-b from-[#9C7A45] to-[#7A5D33] rounded-2xl p-4 sm:p-5 text-white flex flex-col justify-between relative overflow-hidden shadow-md border border-[#D4B98A]/40">
              <div className="absolute inset-0 bg-[radial-gradient(#D4B98A_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />

              <div className="relative z-10 space-y-2">
                <span className="text-[9px] uppercase tracking-widest text-[#E2CBA0] font-bold block">
                  Heritage
                </span>
                <h3 className="font-serif text-base sm:text-lg font-bold leading-tight text-white">
                  Purity in Every Detail
                </h3>
                <p className="text-[11px] text-white/85 leading-relaxed">
                  Experience the sacred essence of Islamic traditions.
                </p>
                <div className="pt-2">
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white text-[#9C7A45] hover:bg-[#FBF7F0] text-[11px] font-bold uppercase tracking-wider rounded-full active:scale-95 transition-all shadow-xs"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="relative h-24 w-full mt-4 rounded-xl overflow-hidden border border-white/20 bg-white/10 flex flex-col items-center justify-center gap-1.5">
                <Sparkles className="w-6 h-6 text-[#E2CBA0]" />
                <span className="font-serif text-xs tracking-[0.2em] uppercase text-[#FBF7F0]/90">
                  AL-KHUZI
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          isOpen={!!quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </>
  );
}
