"use client";

import React from "react";
import Link from "next/link";
import { Heart, ShoppingBag, ArrowRight } from "lucide-react";
import { useWishlist } from "@/context/wishlist-context";
import { ProductCard } from "@/components/products/product-card";
import { Product } from "@/types/database";

export function WishlistContent({ allProducts }: { allProducts: Product[] }) {
  const { wishlistIds } = useWishlist();

  const savedProducts = allProducts.filter((p) => wishlistIds.includes(p.id));

  if (savedProducts.length === 0) {
    return (
      <div className="max-w-xl mx-auto py-20 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-secondary mx-auto flex items-center justify-center text-primary">
          <Heart className="w-8 h-8 text-primary/60" />
        </div>
        <h2 className="font-serif text-2xl font-bold text-charcoal">
          Your Wishlist is Empty
        </h2>
        <p className="text-xs text-muted-foreground max-w-sm mx-auto">
          Explore our collection and click the heart icon on any item to save it to your wishlist.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-secondary text-xs font-semibold rounded-lg hover:bg-primary-800 transition-colors"
        >
          Explore Collection <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center pb-4 border-b border-secondary">
        <p className="text-xs text-charcoal/70">
          Showing {savedProducts.length} saved essentials
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {savedProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

