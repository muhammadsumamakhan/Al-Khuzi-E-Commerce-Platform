import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Terms & Conditions | AL-KHUZI",
  description: "Terms and conditions governing orders and services at AL-KHUZI.",
};

export default function TermsPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Header />
      <main className="flex-1 max-w-4xl mx-auto px-4 py-14 w-full space-y-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary">
          Terms & Conditions
        </h1>
        <div className="bg-white rounded-2xl border border-secondary p-8 shadow-sm space-y-4 text-xs text-charcoal/80 leading-relaxed">
          <p>
            Welcome to <strong>AL-KHUZI</strong>. By accessing or purchasing from our platform, you agree to be bound by these Terms and Conditions.
          </p>
          <p>
            All products are described with the highest degree of accuracy. Handcrafted items like Omani embroidery and natural carved sandalwood beads may exhibit slight artisanal variances that testify to their authentic provenance.
          </p>
          <p>
            Prices are quoted in Pakistani Rupees (PKR) and are inclusive of all applicable duties and taxes. We reserve the right to correct any typographical pricing errors.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}

