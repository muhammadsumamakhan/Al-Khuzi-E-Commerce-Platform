"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Truck, ChevronDown, Check, Package, Zap, Sparkles } from "lucide-react";

const DEFAULT_ANNOUNCEMENTS = [
  { icon: "truck", text: "Nationwide delivery across Pakistan" },
  { icon: "package", text: "Orders packed in 1-2 working days" },
  { icon: "clock", text: "Standard delivery in 3-5 days" },
  { icon: "zap", text: "Express in 1-2 days" },
  { icon: "sparkles", text: "Free Delivery Across Pakistan on Orders Above Rs. 3000" },
];

function ItemIcon({ type }: { type: string }) {
  if (type === "package") return <Package className="w-3 h-3 text-[#E2CBA0] shrink-0" />;
  if (type === "zap") return <Zap className="w-3 h-3 text-[#E2CBA0] shrink-0" />;
  if (type === "sparkles") return <Sparkles className="w-3 h-3 text-[#E2CBA0] shrink-0" />;
  return <Truck className="w-3 h-3 text-[#E2CBA0] shrink-0" />;
}

export function AnnouncementBar({
  text,
  phone = "+92 300 8472910",
}: {
  text?: string;
  phone?: string;
}) {
  const [currency, setCurrency] = useState("PKR");
  const [currencyOpen, setCurrencyOpen] = useState(false);

  // Build marquee items — always include user's core delivery carousel items
  const items = DEFAULT_ANNOUNCEMENTS;

  const renderTrack = (keyPrefix: string) => (
    <div
      key={keyPrefix}
      className="flex items-center shrink-0"
      aria-hidden={keyPrefix === "b"}
    >
      {items.map((item, idx) => (
        <div
          key={`${keyPrefix}-${idx}`}
          className="flex items-center gap-2 px-4 whitespace-nowrap font-medium text-[11px] sm:text-xs tracking-wide"
        >
          <ItemIcon type={item.icon} />
          <span>{item.text}</span>
          <span className="text-[#E2CBA0]/60 pl-4 select-none">•</span>
        </div>
      ))}
    </div>
  );

  return (
    <aside
      aria-label="Store Announcement"
      className="bg-[#9C7A45] text-[#FBF7F0] text-xs py-2 px-4 border-b border-[#7A5D33] z-50 relative"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left/Center: Smooth Infinite Auto-Carousel Marquee (pauses on hover) */}
        <div
          className="flex-1 overflow-hidden relative"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
          }}
        >
          <div className="animate-announcement-marquee">
            {renderTrack("a")}
            {renderTrack("b")}
          </div>
        </div>

        {/* Right: Quick utility links & currency */}
        <div className="hidden md:flex items-center gap-3 text-[11px] text-[#FBF7F0]/95 shrink-0 pl-3 border-l border-[#FBF7F0]/20">
          <Link
            href="/#track-order"
            className="hover:text-[#E2CBA0] transition-colors whitespace-nowrap"
          >
            Track Order
          </Link>
          <span className="text-[#FBF7F0]/30">|</span>
          <Link
            href="/contact"
            className="hover:text-[#E2CBA0] transition-colors"
          >
            Help
          </Link>
          <span className="text-[#FBF7F0]/30">|</span>
          <Link
            href="/contact"
            className="hover:text-[#E2CBA0] transition-colors"
          >
            Contact
          </Link>
          <span className="text-[#FBF7F0]/30">|</span>

          {/* Currency dropdown */}
          <div className="relative">
            <button
              onClick={() => setCurrencyOpen(!currencyOpen)}
              className="flex items-center gap-1 font-semibold hover:text-[#E2CBA0] transition-colors py-0.5"
            >
              <span>{currency}</span>
              <ChevronDown className="w-3 h-3" />
            </button>
            {currencyOpen && (
              <div className="absolute right-0 top-full mt-1 bg-white text-[#242424] rounded-lg shadow-xl border border-[#EFE4D2] py-1 w-24 z-50 text-xs">
                {["PKR", "USD", "AED", "SAR"].map((cur) => (
                  <button
                    key={cur}
                    onClick={() => {
                      setCurrency(cur);
                      setCurrencyOpen(false);
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-[#FBF7F0] flex items-center justify-between font-medium"
                  >
                    <span>{cur}</span>
                    {currency === cur && (
                      <Check className="w-3 h-3 text-[#9C7A45]" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
