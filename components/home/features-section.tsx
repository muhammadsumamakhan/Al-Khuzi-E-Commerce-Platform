import React from "react";
import { Star, ShieldCheck, Truck, Headphones } from "lucide-react";

export function FeaturesSection() {
  const trustItems = [
    {
      icon: Star,
      title: "Trusted by 50K+ Customers",
      subtitle: "Across Pakistan & Overseas",
    },
    {
      icon: ShieldCheck,
      title: "100% Authentic Products",
      subtitle: "Money-Back Guarantee",
    },
    {
      icon: Truck,
      title: "Free Express Delivery",
      subtitle: "On Orders Above Rs. 3,000",
    },
    {
      icon: Headphones,
      title: "Dedicated Support",
      subtitle: "WhatsApp Direct Concierge",
    },
  ];

  return (
    <section className="bg-gradient-to-r from-[#9C7A45] via-[#876838] to-[#9C7A45] text-white py-8 sm:py-10 border-t border-[#D4B98A]/30 shadow-inner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 items-center">
          {trustItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-3.5 group text-left p-2 rounded-xl hover:bg-white/5 transition-colors cursor-default"
              >
                {/* Gold Outlined Circle Icon */}
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-[#D4B98A] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform bg-white/10 shadow-xs">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#E2CBA0]" />
                </div>

                <div className="space-y-0.5">
                  <h4 className="font-sans text-xs sm:text-sm font-bold text-white tracking-wide leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-white/80 font-normal">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
