import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Leaf, ShieldCheck, Sparkles, Truck } from "lucide-react";

/**
 * Hero banner — uses the brand campaign artwork (public/images/hero-banner.jpg).
 * Pure White + Champagne Gold luxury look.
 */
export function HeroSection() {
  const trustPills = [
    {
      icon: Leaf,
      title: "100% Natural Attar",
      subtitle: "Pure Alcohol-Free Oils",
    },
    {
      icon: ShieldCheck,
      title: "Premium Quality",
      subtitle: "Artisanal Craftsmanship",
    },
    {
      icon: Sparkles,
      title: "Islamic Essence",
      subtitle: "Timeless Sunnah Lifestyle",
    },
    {
      icon: Truck,
      title: "Free Express Delivery",
      subtitle: "On Orders Above Rs. 3,000",
    },
  ];

  return (
    <section className="relative bg-white overflow-hidden">
      <h1 className="sr-only">
        AL-KHUZI — Pure Fragrance, Blessed Lifestyle. Premium Islamic collection of
        Attar, Topi and Tasbih.
      </h1>

      {/* Main Banner Artwork with Interactive Click Hotspots */}
      <div className="relative w-full aspect-[1024/426] overflow-hidden group">
        <Image
          src="/images/hero-banner.jpg"
          alt="AL-KHUZI pure fragrance, blessed lifestyle collection"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center group-hover:scale-[1.008] transition-transform duration-700 ease-out"
        />

        {/* Hotspot: Click target over the painted "Shop Now" button */}
        <Link
          href="/shop"
          aria-label="Shop Now"
          className="absolute rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B98A] transition-all hover:ring-2 hover:ring-[#D4B98A]/60 hover:shadow-lg hover:shadow-[#D4B98A]/30 active:scale-95"
          style={{ left: "16.5%", top: "67%", width: "12.2%", height: "10.5%" }}
        />

        {/* Hotspot: Click target over the product arrangement on the right */}
        <Link
          href="/category/attar"
          aria-label="Explore Pure Attars"
          className="absolute cursor-pointer"
          style={{ left: "42%", top: "12%", width: "48%", height: "82%" }}
        />
      </div>

      {/* Mobile CTA bar (for phones where painted button is small) */}
      <div className="sm:hidden flex items-center justify-center gap-3 px-4 py-3 bg-[#FBF7F0] border-b border-[#EFE4D2]">
        <Link
          href="/shop"
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-[#9C7A45] hover:bg-[#876838] active:scale-95 text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-sm transition-all"
        >
          <span>Shop Collection</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <Link
          href="/category/attar"
          className="flex-1 inline-flex items-center justify-center px-5 py-2.5 border border-[#D4B98A] text-[#9C7A45] hover:bg-white active:scale-95 text-xs font-bold uppercase tracking-wider rounded-full transition-all"
        >
          Explore Attars
        </Link>
      </div>

      {/* 4 Brand Pillars Strip (Echoing the Banner's Badges) */}
      <div className="border-b border-[#EFE4D2] bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {trustPills.map((pill, idx) => {
              const Icon = pill.icon;
              return (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#FBF7F0] transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FBF7F0] border border-[#EFE4D2] flex items-center justify-center shrink-0 text-[#9C7A45] shadow-2xs">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-xs sm:text-sm font-bold text-[#242424] leading-tight">
                      {pill.title}
                    </h4>
                    <p className="text-[11px] text-[#7A7568]">
                      {pill.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
