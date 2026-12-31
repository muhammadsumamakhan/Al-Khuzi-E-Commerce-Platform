"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Product } from "@/types/database";
import { ProductCard } from "@/components/products/product-card";

export function FeaturedProductsShowcase({
  allProducts,
}: {
  allProducts: Product[];
}) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [isPaused, setIsPaused] = useState(false);
  const [activeDot, setActiveDot] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const filterTabs = [
    { id: "all", label: "All Collections" },
    { id: "islamic-topi", label: "Islamic Topi" },
    { id: "tasbih", label: "Tasbih Beads" },
    { id: "attar", label: "Pure Attar" },
  ];

  // Real catalog data only — featured first, include all matching products for carousel
  const sorted = [...allProducts].sort(
    (a, b) => Number(!!b.is_featured) - Number(!!a.is_featured)
  );
  const filteredProducts =
    activeCategory === "all"
      ? sorted
      : sorted.filter((p) => p.category?.slug === activeCategory);

  const getStepWidth = useCallback(() => {
    const el = trackRef.current;
    if (!el || !el.firstElementChild) return 260;
    const firstCard = el.firstElementChild as HTMLElement;
    return firstCard.offsetWidth + 16; // card width + gap-4 (16px)
  }, []);

  const slideBy = useCallback(
    (direction: "next" | "prev") => {
      const el = trackRef.current;
      if (!el) return;
      const step = getStepWidth();
      const maxScroll = el.scrollWidth - el.clientWidth;

      if (maxScroll <= 4) return;

      if (direction === "next") {
        if (el.scrollLeft >= maxScroll - 8) {
          el.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          el.scrollTo({
            left: Math.min(maxScroll, el.scrollLeft + step),
            behavior: "smooth",
          });
        }
      } else {
        if (el.scrollLeft <= 8) {
          el.scrollTo({ left: maxScroll, behavior: "smooth" });
        } else {
          el.scrollTo({
            left: Math.max(0, el.scrollLeft - step),
            behavior: "smooth",
          });
        }
      }
    },
    [getStepWidth]
  );

  // Reset scroll to start when category tab changes
  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
    setActiveDot(0);
  }, [activeCategory]);

  // Auto-play carousel every 3.5 seconds (pauses cleanly on hover/touch)
  useEffect(() => {
    if (isPaused || filteredProducts.length <= 1) return;
    const timer = setInterval(() => {
      slideBy("next");
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused, filteredProducts.length, slideBy]);

  // Track active progress dot on scroll
  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const step = getStepWidth();
    const index = Math.round(el.scrollLeft / step);
    setActiveDot(index);
  };

  return (
    <section className="py-12 sm:py-16 bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header: Title on Left, Filter Tabs on Right */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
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

        {/* Auto-Sliding Carousel Wrapper */}
        {filteredProducts.length === 0 ? (
          <div className="flex items-center justify-center rounded-xl border border-dashed border-[#EFE4D2] bg-[#FBF7F0] p-10 text-xs text-[#7A7568]">
            No products in this category yet.
          </div>
        ) : (
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
          >
            {/* Track + Side Arrows Container (arrows vertically centered on cards) */}
            <div className="relative">
              {/* Left Side Floating Arrow */}
              <button
                type="button"
                onClick={() => slideBy("prev")}
                aria-label="Previous products"
                className="hidden sm:flex absolute left-1 xl:-left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-[#EFE4D2] bg-white/95 backdrop-blur-xs hover:border-[#9C7A45] hover:bg-[#9C7A45] text-[#242424] hover:text-white items-center justify-center shadow-lg active:scale-90 transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Right Side Floating Arrow */}
              <button
                type="button"
                onClick={() => slideBy("next")}
                aria-label="Next products"
                className="hidden sm:flex absolute right-1 xl:-right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-[#EFE4D2] bg-white/95 backdrop-blur-xs hover:border-[#9C7A45] hover:bg-[#9C7A45] text-[#242424] hover:text-white items-center justify-center shadow-lg active:scale-90 transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Carousel Track — 2 per row mobile, 3 tablet, 5 desktop */}
              <div
                ref={trackRef}
                onScroll={handleScroll}
                className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="snap-start shrink-0 w-[calc((100%-16px)/2)] sm:w-[calc((100%-32px)/3)] lg:w-[calc((100%-64px)/5)]"
                  >
                    <ProductCard product={product} compact />
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Centered Progress Dots */}
            <div className="mt-5 flex items-center justify-center gap-1.5">
              {filteredProducts.map((prod, idx) => (
                <button
                  key={prod.id}
                  type="button"
                  onClick={() => {
                    const el = trackRef.current;
                    if (!el) return;
                    el.scrollTo({
                      left: idx * getStepWidth(),
                      behavior: "smooth",
                    });
                  }}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeDot === idx
                      ? "w-7 bg-[#9C7A45]"
                      : "w-2 bg-[#EFE4D2] hover:bg-[#D4B98A]"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
