"use client";

import React, { useState } from "react";
import { Truck, Search, ShieldCheck, Clock, CheckCircle } from "lucide-react";
import { OrderTrackingModal } from "@/components/common/order-tracking-modal";

export function OrderTrackingStrip() {
  const [orderQuery, setOrderQuery] = useState("");
  const [trackingModalOpen, setTrackingModalOpen] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState("");

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = orderQuery.trim().replace(/^#/, "");
    setSubmittedOrder(clean);
    setTrackingModalOpen(true);
  };

  return (
    <>
      <section className="bg-[#FBF7F0] text-[#242424] py-6 border-y border-[#EFE4D2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-5">
            {/* Left Text */}
            <div className="flex items-center gap-3 text-center lg:text-left">
              <div className="w-11 h-11 rounded-xl bg-white border border-[#EFE4D2] text-[#9C7A45] flex items-center justify-center shrink-0 shadow-xs">
                <Truck className="w-5 h-5 text-[#9C7A45]" />
              </div>
              <div>
                <p className="text-[11px] uppercase font-bold tracking-widest text-[#9C7A45]">
                  Nationwide Delivery Tracking
                </p>
                <h3 className="font-serif text-sm sm:text-base font-bold text-[#242424]">
                  Track Your AL-KHUZI Consignment Across Pakistan
                </h3>
              </div>
            </div>

            {/* Quick Track Input */}
            <form
              onSubmit={handleTrack}
              className="flex items-center gap-2 w-full lg:w-auto"
            >
              <div className="relative flex-1 lg:w-80">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7A7568]" />
                <input
                  type="text"
                  value={orderQuery}
                  onChange={(e) => setOrderQuery(e.target.value)}
                  placeholder="Enter Order # (e.g. AK-2026-4542)"
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-white text-[#242424] rounded-xl border border-[#EFE4D2] focus:outline-none focus:ring-1 focus:ring-[#9C7A45] focus:border-[#9C7A45] font-medium placeholder:text-[#8C877D] shadow-2xs transition-all"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#9C7A45] text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-[#876838] active:scale-95 transition-all shrink-0 shadow-xs hover:shadow-md"
              >
                Track Order
              </button>
            </form>

            {/* Trust Guarantees */}
            <div className="hidden xl:flex items-center gap-6 text-xs text-[#242424]/80">
              <div className="flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-4 h-4 text-[#9C7A45]" />
                <span>Cash on Delivery</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium">
                <Clock className="w-4 h-4 text-[#9C7A45]" />
                <span>24hr Dispatch</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium text-emerald-800">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>100% Halal Verified</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <OrderTrackingModal
        isOpen={trackingModalOpen}
        onClose={() => setTrackingModalOpen(false)}
        initialOrderNumber={submittedOrder}
      />
    </>
  );
}
