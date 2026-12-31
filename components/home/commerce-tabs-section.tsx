"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Flame } from "lucide-react";
import { Product } from "@/types/database";
import { ProductCard } from "@/components/products/product-card";

export function CommerceTabsSection({
  allProducts,
}: {
  allProducts: Product[];
}) {
  const [activeTab, setActiveTab] = useState<string>("bestsellers");

  const tabs = [
    { id: "bestsellers", label: "Best Sellers", icon: Flame },
    { id: "topi", label: "Islamic Topis", categorySlug: "islamic-topi" },
    { id: "tasbih", label: "Tasbih Rosaries", categorySlug: "tasbih" },
    { id: "attar", label: "Pure Attar Oils", categorySlug: "attar" },
    { id: "featured", label: "Signature Picks", icon: Sparkles },
  ];

  let displayProducts = [...allProducts];
  if (activeTab === "bestsellers") {
    displayProducts = allProducts.filter((p) => p.is_bestseller);
  } else if (activeTab === "featured") {
    displayProducts = allProducts.filter((p) => p.is_featured);
  } else if (activeTab === "topi") {
    displayProducts = allProducts.filter((p) => p.category?.slug === "islamic-topi");
  } else if (activeTab === "tasbih") {
    displayProducts = allProducts.filter((p) => p.category?.slug === "tasbih");
  } else if (activeTab === "attar") {
    displayProducts = allProducts.filter((p) => p.category?.slug === "attar");
  }

  return (
    <section className="py-14 sm:py-18 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header and Commercial Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 border-b border-[#EFE4D2] pb-4">
        <div>
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#9C7A45] font-bold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#9C7A45]" /> AL-KHUZI Emporium
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#242424] mt-1">
            Trending Islamic Essentials
          </h2>
        </div>

        {/* Tab Switcher Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl font-bold transition-all duration-200 whitespace-nowrap flex items-center gap-1.5 active:scale-95 ${
                  isActive
                    ? "bg-[#9C7A45] text-white shadow-md shadow-[#9C7A45]/20 scale-[1.02]"
                    : "bg-white text-[#242424] border border-[#EFE4D2] hover:border-[#D4B98A] hover:bg-[#FBF7F0]"
                }`}
              >
                {Icon && <Icon className="w-3.5 h-3.5 text-[#D4B98A]" />}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid of Products — 5 per row on desktop */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {displayProducts.slice(0, 10).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Bottom Collection Banner Link */}
      <div className="mt-10 text-center">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#9C7A45] hover:bg-[#876838] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all active:scale-95 shadow-md hover:shadow-lg hover:gap-3"
        >
          <span>View Complete Catalog ({allProducts.length} Items)</span>
          <ArrowRight className="w-4 h-4 text-[#E2CBA0]" />
        </Link>
      </div>
    </section>
  );
}
