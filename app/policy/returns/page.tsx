import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Return & Exchange Policy | AL-KHUZI",
  description: "Learn about AL-KHUZI's 7-day return and exchange policy.",
};

export default function ReturnsPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Header />
      <main className="flex-1 max-w-4xl mx-auto px-4 py-14 w-full space-y-8">
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-[0.25em] text-accent font-semibold">
            Patron Guarantee
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary">
            Return & Exchange Policy
          </h1>
          <p className="text-xs text-muted-foreground">Last updated: February 2026</p>
        </div>

        <div className="bg-white rounded-2xl border border-secondary p-8 shadow-sm space-y-6 text-sm text-charcoal/80 leading-relaxed">
          <p>
            At <strong>AL-KHUZI</strong>, we hold ourselves to the highest standards of Islamic commerce and consumer satisfaction. If an item fails to meet your expectations or arrives defective, we are pleased to offer a straightforward 7-day return and exchange policy.
          </p>

          <h3 className="font-serif text-base font-bold text-primary">1. Eligibility for Return</h3>
          <ul className="list-disc pl-5 space-y-1 text-xs">
            <li>Item must be unworn, unwashed, and in its original presentation packaging.</li>
            <li>For Attars, the security seal of the crystal flacon must remain unopened for hygiene reasons.</li>
            <li>Request must be lodged within 7 days of verified courier delivery.</li>
          </ul>

          <h3 className="font-serif text-base font-bold text-primary">2. Defective or Damaged In Transit</h3>
          <p className="text-xs">
            In the rare event of transit damage (such as broken crystal flacons or beads), please photograph the damage and contact our WhatsApp concierge (+92 300 8472910) immediately. A free replacement will be dispatched promptly.
          </p>

          <h3 className="font-serif text-base font-bold text-primary">3. Refund Processing</h3>
          <p className="text-xs">
            Refunds are issued directly via Bank Transfer / EasyPaisa / JazzCash within 3 business days of receiving and inspecting the returned item.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}

