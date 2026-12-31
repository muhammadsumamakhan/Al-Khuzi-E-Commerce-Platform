"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Product } from "@/types/database";
import { ProductCard } from "@/components/products/product-card";

export function FeaturedProductsShowcase({
  allProducts,
}: {
  allProducts: Product[];
}) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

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

  return (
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

        {/* Grid: 5 unified product cards + 1 vertical feature card */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {filteredProducts.length === 0 && (
            <div className="col-span-2 sm:col-span-2 lg:col-span-5 flex items-center justify-center rounded-xl border border-dashed border-[#EFE4D2] bg-[#FBF7F0] p-10 text-xs text-[#7A7568]">
              No products in this category yet.
            </div>
          )}

          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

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
  );
}
