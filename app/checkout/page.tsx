import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CheckoutForm } from "./checkout-form";

export const metadata: Metadata = {
  title: "Secure Checkout | AL-KHUZI",
  description: "Complete your order with Cash on Delivery or Islamic Bank Transfer.",
};

export default function CheckoutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 w-full">
        <div className="mb-8 text-center max-w-xl mx-auto">
          <span className="text-xs uppercase tracking-[0.25em] text-accent font-semibold">
            Final Step
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary mt-1">
            Express Checkout
          </h1>
          <p className="text-xs sm:text-sm text-charcoal/70 mt-1">
            Fast, secure dispatch across Pakistan with Cash on Delivery & Bank Transfer.
          </p>
        </div>
        <CheckoutForm />
      </main>
      <Footer />
    </div>
  );
}

