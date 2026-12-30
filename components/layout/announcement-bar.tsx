"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Truck, ChevronDown, Check } from "lucide-react";

export function AnnouncementBar({
  text = "Free Delivery Across Pakistan on Orders Above Rs. 3000",
  phone = "+92 300 8472910",
}: {
  text?: string;
  phone?: string;
}) {
  const [currency, setCurrency] = useState("PKR");
  const [currencyOpen, setCurrencyOpen] = useState(false);

  return (
    <aside
      aria-label="Store Announcement"
      className="bg-[#9C7A45] text-[#FBF7F0] text-xs py-2 px-4 border-b border-[#7A5D33] z-50 relative"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left: Free delivery badge */}
        <div className="flex items-center gap-2 font-medium text-[11px] sm:text-xs">
          <span className="w-5 h-5 rounded-full bg-[#876838] flex items-center justify-center text-[#D4B98A]">
            <Truck className="w-3 h-3 text-[#D4B98A]" />
          </span>
          <span>{text}</span>
        </div>

        {/* Right: Quick utility links & currency */}
        <div className="hidden sm:flex items-center gap-3 text-[11px] text-[#FBF7F0]/90">
          <Link
            href="/#track-order"
            className="hover:text-[#D4B98A] transition-colors"
          >
            Track Order
          </Link>
          <span className="text-[#FBF7F0]/30">|</span>
          <Link
            href="/contact"
            className="hover:text-[#D4B98A] transition-colors"
          >
            Help
          </Link>
          <span className="text-[#FBF7F0]/30">|</span>
          <Link
            href="/contact"
            className="hover:text-[#D4B98A] transition-colors"
          >
            Contact
          </Link>
          <span className="text-[#FBF7F0]/30">|</span>

          {/* Currency dropdown */}
          <div className="relative">
            <button
              onClick={() => setCurrencyOpen(!currencyOpen)}
              className="flex items-center gap-1 font-semibold hover:text-[#D4B98A] transition-colors py-0.5"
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
                    className="w-full text-left px-3 py-1.5 hover:bg-[#FFFFFF] flex items-center justify-between font-medium"
                  >
                    <span>{cur}</span>
                    {currency === cur && <Check className="w-3 h-3 text-[#9C7A45]" />}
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
