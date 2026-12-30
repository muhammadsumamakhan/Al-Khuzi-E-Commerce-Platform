import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WishlistContent } from "./wishlist-content";
import { getProducts } from "@/lib/data/store-data";

export const metadata: Metadata = {
  title: "My Wishlist | AL-KHUZI",
  description: "View and manage your saved AL-KHUZI Islamic essentials.",
};

export default async function WishlistPage() {
  const products = await getProducts();

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 w-full">
        <div className="mb-8">
          <Link
            href="/account"
            className="text-xs text-muted-foreground hover:text-primary transition-colors"
          >
            ← Back to Account
          </Link>
          <h1 className="font-serif text-3xl font-bold text-primary mt-1">
            My Wishlist
          </h1>
          <p className="text-xs sm:text-sm text-charcoal/70">
            Keep track of your favored kufis, prayer beads, and pure attars.
          </p>
        </div>

        <WishlistContent allProducts={products} />
      </main>

      <Footer />
    </div>
  );
}

