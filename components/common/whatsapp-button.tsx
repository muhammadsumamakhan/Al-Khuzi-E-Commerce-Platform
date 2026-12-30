"use client";

import React, { useState } from "react";
import { MessageCircle, X } from "lucide-react";

export function WhatsAppFloatingButton({
  phoneNumber = "923008472910",
  customMessage = "Assalam-o-Alaikum, I would like to inquire about AL-KHUZI premium essentials.",
}: {
  phoneNumber?: string;
  customMessage?: string;
}) {
  const [showTooltip, setShowTooltip] = useState(false);

  const cleanPhone = phoneNumber.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    customMessage
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center group">
      {/* Tooltip bubble */}
      <div
        className={`absolute right-16 bottom-1 bg-white text-charcoal text-xs font-medium px-3 py-2 rounded-lg shadow-xl border border-secondary transition-all duration-300 whitespace-nowrap hidden sm:block ${
          showTooltip ? "opacity-100 translate-x-0" : "opacity-90 pointer-events-none"
        }`}
      >
        <div className="flex items-center gap-1.5 font-semibold text-primary">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          Chat with AL-KHUZI
        </div>
        <div className="text-[11px] text-muted-foreground mt-0.5">
          Ask questions or order via WhatsApp
        </div>
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact AL-KHUZI on WhatsApp"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 border-2 border-white focus:outline-none focus:ring-4 focus:ring-emerald-400/40"
      >
        <MessageCircle className="w-7 h-7 fill-white stroke-none" />
      </a>
    </div>
  );
}

