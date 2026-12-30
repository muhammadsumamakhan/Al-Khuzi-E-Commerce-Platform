import React from "react";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Header />
      <main className="flex-1 flex items-center justify-center py-20 px-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-secondary shadow-xl p-8 sm:p-10 text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-secondary mx-auto flex items-center justify-center text-primary">
            <Compass className="w-8 h-8 text-accent animate-spin-slow" />
          </div>
          <span className="text-xs uppercase tracking-[0.25em] text-accent font-semibold block">
            404 — Path Not Found
          </span>
          <h1 className="font-serif text-3xl font-bold text-primary">
            The Page Has Moved
          </h1>
          <p className="text-xs text-charcoal/70">
            The sanctuary page you are seeking could not be found. Let us guide you back to our curated collections.
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-secondary font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-primary-800 transition-colors shadow-md"
            >
              Return to Storefront <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

