"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Crown, Droplets, Tag, Grid } from "lucide-react";

interface CategoryStory {
  title: string;
  href: string;
  badge?: string;
  icon: "grid" | "crown" | "sparkles" | "droplets" | "tag";
}

function StoryIcon({ type }: { type: CategoryStory["icon"] }) {
  switch (type) {
    case "grid":
      return <Grid className="w-6 h-6 text-[#9C7A45]" />;
    case "crown":
      return <Crown className="w-6 h-6 text-[#9C7A45]" />;
    case "droplets":
      return <Droplets className="w-6 h-6 text-[#9C7A45]" />;
    case "tag":
      return <Tag className="w-6 h-6 text-[#9C7A45]" />;
    default:
      return <Sparkles className="w-6 h-6 text-[#9C7A45]" />;
  }
}

export function CategoryStories() {
  const stories: CategoryStory[] = [
    { title: "All Products", href: "/shop", badge: "Browse", icon: "grid" },
    { title: "Omani Kufi", href: "/category/islamic-topi", badge: "Popular", icon: "crown" },
    { title: "Prayer Caps", href: "/category/islamic-topi", icon: "crown" },
    { title: "Sandalwood", href: "/category/tasbih", badge: "Fragrant", icon: "sparkles" },
    { title: "Black Onyx", href: "/category/tasbih", badge: "Silver 925", icon: "sparkles" },
    { title: "Dehn Al Oudh", href: "/category/attar", badge: "Pure Oud", icon: "droplets" },
    { title: "Taif Rose", href: "/category/attar", badge: "Alcohol-Free", icon: "droplets" },
    { title: "Offers & Sale", href: "/shop?sort=bestseller", badge: "Best Sellers", icon: "tag" },
  ];

  return (
    <section className="bg-white border-b border-secondary/80 py-4 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto no-scrollbar pb-1">
          {stories.map((story, i) => (
            <Link
              key={i}
              href={story.href}
              className="flex flex-col items-center gap-1.5 shrink-0 group cursor-pointer"
            >
              <div className="relative p-0.5 rounded-full bg-gradient-to-tr from-[#D4B98A] via-[#E2CBA0] to-[#9C7A45] group-hover:scale-105 transition-transform duration-200">
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-white bg-[#FBF7F0] flex items-center justify-center">
                  <StoryIcon type={story.icon} />
                </div>
                {story.badge && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-[#9C7A45] text-white text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-full whitespace-nowrap shadow-sm border border-white">
                    {story.badge}
                  </span>
                )}
              </div>
              <span className="text-[11px] sm:text-xs font-semibold text-charcoal group-hover:text-primary transition-colors text-center line-clamp-1 max-w-[76px]">
                {story.title}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
