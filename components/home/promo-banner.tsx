import React from "react";
import Link from "next/link";
import { ArrowRight, Gift } from "lucide-react";

export function PromoBanner() {
  return (
    <section className="py-12 bg-primary text-secondary relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D4B98A_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-3xl bg-primary-950/80 border border-accent/30 p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-4 text-center lg:text-left max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-bold tracking-wider uppercase">
              <Gift className="w-3.5 h-3.5" />
              <span>Complimentary Gift Packaging</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white leading-tight">
              Curate a Bespoke Spiritual Gift Box
            </h2>
            <p className="text-xs sm:text-sm text-secondary/80 leading-relaxed">
              Pair any Omani Kufi, Sandalwood Tasbih, and Attar oil in our signature velvet-lined presentation chest. Enjoy complimentary nationwide delivery and personal calligraphy message card.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              href="/shop"
              className="px-8 py-3.5 bg-accent text-primary font-bold text-xs uppercase tracking-wider rounded-lg hover:bg-accent-400 transition-colors flex items-center justify-center gap-2 shadow-gold"
            >
              Build Gift Set <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3.5 border border-secondary/30 text-white font-medium text-xs uppercase tracking-wider rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center"
            >
              Corporate Inquiries
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

