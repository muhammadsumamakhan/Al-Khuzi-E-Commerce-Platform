import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, Crown, Droplets } from "lucide-react";
import { Category } from "@/types/database";

const CATEGORY_META: Record<
  string,
  { subtitle: string; badge: string; icon: "crown" | "sparkles" | "droplets" }
> = {
  "islamic-topi": {
    subtitle: "Traditional & Stylish",
    badge: "Hand-Stitched",
    icon: "crown",
  },
  tasbih: {
    subtitle: "Count Your Blessings",
    badge: "Aged Sandalwood",
    icon: "sparkles",
  },
  attar: {
    subtitle: "Pure & Alcohol-Free",
    badge: "100% Concentrated",
    icon: "droplets",
  },
};

function CategoryIcon({ type }: { type: "crown" | "sparkles" | "droplets" }) {
  if (type === "crown") return <Crown className="w-8 h-8 text-[#9C7A45]" />;
  if (type === "droplets") return <Droplets className="w-8 h-8 text-[#9C7A45]" />;
  return <Sparkles className="w-8 h-8 text-[#9C7A45]" />;
}

export function CategoryGrid({ categories }: { categories: Category[] }) {
  const displayCategories = categories.filter((c) => c.is_active !== false);

  return (
    <section className="py-12 sm:py-16 bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading with Decorative Lines: ― Shop by Categories ― */}
        <div className="flex items-center justify-center gap-4 mb-8 sm:mb-10">
          <div className="h-[1px] w-12 sm:w-20 bg-[#D4B98A]" />
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#9C7A45] tracking-wide text-center">
            Shop by Categories
          </h2>
          <div className="h-[1px] w-12 sm:w-20 bg-[#D4B98A]" />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {displayCategories.map((cat) => {
            const meta = CATEGORY_META[cat.slug] || {
              subtitle: cat.description?.slice(0, 32) || "Islamic Essentials",
              badge: "AL-KHUZI Collection",
              icon: "sparkles" as const,
            };

            return (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                className="bg-[#FBF7F0] rounded-2xl p-5 border border-[#EFE4D2] hover:border-[#D4B98A] transition-all duration-300 shadow-2xs hover:shadow-xl hover:-translate-y-1 flex items-center gap-4 group cursor-pointer"
              >
                {/* Left: Category Uploaded Image OR Champagne Gold Emblem */}
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-xl overflow-hidden bg-white border border-[#EFE4D2] shrink-0 flex items-center justify-center">
                  {cat.image_url ? (
                    <Image
                      src={cat.image_url}
                      alt={cat.name}
                      fill
                      sizes="150px"
                      className="object-cover rounded-lg group-hover:scale-108 transition-transform duration-500 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#FBF7F0] via-white to-[#EFE4D2]/60 gap-1.5">
                      <div className="w-12 h-12 rounded-full bg-[#FBF7F0] border border-[#D4B98A]/60 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <CategoryIcon type={meta.icon} />
                      </div>
                      <span className="text-[9px] uppercase tracking-widest text-[#9C7A45]/75 font-bold">
                        {cat.name}
                      </span>
                    </div>
                  )}
                </div>

                {/* Right: Info & Pill Explore Button */}
                <div className="flex-1 space-y-1.5">
                  <span className="text-[10px] uppercase tracking-wider text-[#9C7A45] font-bold">
                    {meta.badge}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#242424] group-hover:text-[#9C7A45] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[#7A7568] font-medium line-clamp-1">
                    {meta.subtitle}
                  </p>

                  <div className="pt-2">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#9C7A45] group-hover:bg-[#876838] text-white rounded-full text-xs font-bold uppercase tracking-wider shadow-xs transition-all duration-200 group-hover:gap-2 active:scale-95">
                      <span>Explore</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
