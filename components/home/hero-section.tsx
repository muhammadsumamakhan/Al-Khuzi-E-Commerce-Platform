import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Leaf, ShieldCheck, Sparkles, Truck } from "lucide-react";

/**
 * Hero Section — Crisp Real HTML Typography & Interactive Controls
 * overlaid seamlessly onto the clean sunlit archway + AL-KHUZI product backdrop.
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
      {/* Desktop & Tablet Compact Sleek Hero matching original ~1024x426 height */}
      <div className="relative w-full bg-[#FBF7F0] lg:h-[420px] xl:h-[460px] flex flex-col lg:block overflow-hidden">
        {/* Background Artwork (Desktop: full-bleed; Mobile: shown neatly below text) */}
        <div className="hidden lg:block absolute inset-0">
          <Image
            src="/images/hero-bg.jpg"
            alt="AL-KHUZI luxury attar bottles, white embroidered topi, and tasbih on marble"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Subtle left-side radial glow so HTML text stays crystal clear */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(90deg, rgba(255,253,248,0.82) 0%, rgba(255,253,248,0.58) 38%, rgba(255,253,248,0) 56%)",
            }}
          />
        </div>

        {/* Left Content Column — Left-Aligned Crisp Real HTML Typography */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-0 flex items-center lg:h-full">
          <div className="w-full lg:w-[52%] flex flex-col items-start text-left space-y-3.5 sm:space-y-4">
            {/* 1. Categories Eyebrow */}
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-7 bg-[#9C7A45] rounded-full" />
              <p className="text-xs sm:text-sm font-bold tracking-[0.28em] text-[#9C7A45] uppercase">
                ATTAR &nbsp;•&nbsp; TOPI &nbsp;•&nbsp; TASBIH
              </p>
            </div>

            {/* 2. Main Editorial Headline (Larger & Crisp) */}
            <h1 className="font-serif text-4xl sm:text-5xl xl:text-[54px] font-bold leading-[1.1] tracking-tight text-[#242424]">
              Pure Fragrance...
              <span className="block mt-1">
                <span className="text-[#9C7A45] italic font-serif font-medium">
                  Blessed
                </span>{" "}
                <span className="text-[#242424]">Lifestyle</span>
              </span>
            </h1>

            {/* 3. Subheadline */}
            <p className="text-sm sm:text-base xl:text-[17px] font-medium text-[#4F473B] max-w-lg leading-relaxed">
              Premium Islamic Collection for a Peaceful Life
            </p>

            {/* 4. Interactive Shop Now CTA Button */}
            <div className="pt-1">
              <Link
                href="/shop"
                className="group inline-flex items-center gap-2.5 px-8 sm:px-9 py-3 sm:py-3.5 bg-gradient-to-r from-[#9C7A45] to-[#876838] hover:from-[#B08D54] hover:to-[#9C7A45] text-white font-semibold text-sm sm:text-[15px] tracking-wide rounded-full border-2 border-[#E2CBA0]/70 shadow-md hover:shadow-xl active:scale-95 transition-all"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4 text-[#FBF7F0] group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* 5. Three Signature Badges (Left-aligned, Larger Text) */}
            <div className="pt-2 flex flex-wrap items-center gap-5 sm:gap-7">
              <div className="flex items-center gap-2">
                <Leaf className="w-5 h-5 text-[#9C7A45] stroke-[1.8] shrink-0" />
                <span className="text-xs sm:text-[13px] font-semibold text-[#242424] leading-tight">
                  100% Natural Attar
                </span>
              </div>

              <span className="hidden sm:block h-5 w-[1px] bg-[#D4B98A]/70" aria-hidden="true" />

              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#9C7A45] stroke-[1.8] shrink-0" />
                <span className="text-xs sm:text-[13px] font-semibold text-[#242424] leading-tight">
                  Premium Quality
                </span>
              </div>

              <span className="hidden sm:block h-5 w-[1px] bg-[#D4B98A]/70" aria-hidden="true" />

              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#9C7A45] stroke-[1.8] shrink-0" />
                <span className="text-xs sm:text-[13px] font-semibold text-[#242424] leading-tight">
                  Islamic Essence
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Product Still-Life Showcase (compact height) */}
        <div className="lg:hidden relative w-full aspect-[16/9] border-t border-[#EFE4D2]">
          <Image
            src="/images/hero-bg.jpg"
            alt="AL-KHUZI luxury attar bottles, white embroidered topi, and tasbih"
            fill
            priority
            sizes="100vw"
            className="object-cover object-right"
          />
        </div>
      </div>

      {/* 4 Brand Pillars Strip */}
      <div className="border-y border-[#EFE4D2] bg-[#FFFFFF]">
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
                    <p className="text-[11px] text-[#7A7568]">{pill.subtitle}</p>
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
