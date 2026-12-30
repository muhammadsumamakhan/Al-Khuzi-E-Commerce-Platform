"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Check, Star, Eye } from "lucide-react";
import { Product } from "@/types/database";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { formatPrice } from "@/lib/utils";
import { QuickViewModal } from "./quick-view-modal";
import { ProductImagePlaceholder } from "@/components/common/image-placeholder";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [isAdded, setIsAdded] = useState(false);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const isFavorited = isInWishlist(product.id);
  const primaryImage =
    product.images?.find((img) => img.is_primary)?.image_url ||
    product.images?.[0]?.image_url ||
    "";

  const hasDiscount =
    product.sale_price !== null &&
    product.sale_price !== undefined &&
    product.sale_price < product.base_price;

  const discountPercent = hasDiscount
    ? Math.round(
        ((product.base_price - product.sale_price!) / product.base_price) * 100
      )
    : 0;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Pick first variant if present, else null
    const firstVariant =
      product.variants && product.variants.length > 0
        ? product.variants[0]
        : null;

    addItem(product, firstVariant, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsQuickViewOpen(true);
  };

  const isLowStock =
    product.stock_quantity > 0 &&
    product.stock_quantity <= product.low_stock_threshold;
  const isOutOfStock = product.stock_quantity <= 0;

  return (
    <>
      <div className="group relative bg-white rounded-xl overflow-hidden border border-secondary hover:border-accent/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
          {hasDiscount && (
            <span className="bg-red-700 text-white text-[10px] font-bold px-2 py-0.5 rounded tracking-wider uppercase shadow-sm">
              {discountPercent}% OFF
            </span>
          )}
          {product.is_bestseller && (
            <span className="bg-accent text-primary text-[10px] font-bold px-2 py-0.5 rounded tracking-wider uppercase shadow-sm">
              Best Seller
            </span>
          )}
          {isLowStock && (
            <span className="bg-amber-600 text-white text-[10px] font-bold px-2 py-0.5 rounded tracking-wider uppercase shadow-sm">
              Only {product.stock_quantity} Left
            </span>
          )}
          {isOutOfStock && (
            <span className="bg-charcoal text-white text-[10px] font-bold px-2 py-0.5 rounded tracking-wider uppercase shadow-sm">
              Sold Out
            </span>
          )}
        </div>

        {/* Top Right Action Icons (Wishlist & Quick View) */}
        <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5">
          <button
            onClick={handleWishlistToggle}
            className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs shadow-sm flex items-center justify-center text-charcoal hover:text-red-500 hover:scale-110 active:scale-90 transition-all duration-200"
            aria-label="Add to Wishlist"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isFavorited ? "fill-red-500 text-red-500" : "text-charcoal"
              }`}
            />
          </button>

          <button
            onClick={handleQuickViewClick}
            className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs shadow-sm flex items-center justify-center text-charcoal hover:text-primary hover:scale-110 active:scale-90 transition-all duration-200 opacity-90 sm:opacity-0 group-hover:opacity-100"
            aria-label="Quick View"
          >
            <Eye className="w-4 h-4 text-charcoal hover:text-primary" />
          </button>
        </div>

        {/* Image Container with Link */}
        <Link
          href={`/product/${product.slug}`}
          className="relative block aspect-square w-full overflow-hidden bg-secondary/30"
        >
          {primaryImage ? (
            <Image
              src={primaryImage}
              alt={product.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
            />
          ) : (
            <ProductImagePlaceholder label="Upload Photo" />
          )}

          {/* Quick View Bar on desktop hover */}
          <div
            onClick={handleQuickViewClick}
            className="hidden sm:flex absolute inset-x-0 bottom-0 bg-primary/90 text-secondary text-xs font-bold py-2 justify-center items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-accent" />
            <span>Quick View</span>
          </div>
        </Link>

        {/* Content */}
        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
          <div className="space-y-1">
            {product.category && (
              <p className="text-[11px] font-medium tracking-wider uppercase text-accent-700">
                {product.category.name}
              </p>
            )}

            <Link
              href={`/product/${product.slug}`}
              className="block font-serif text-base font-bold text-charcoal group-hover:text-primary transition-colors line-clamp-1"
            >
              {product.title}
            </Link>

            {product.subtitle && (
              <p className="text-xs text-muted-foreground line-clamp-1">
                {product.subtitle}
              </p>
            )}

            {/* Rating */}
            <div className="flex items-center gap-1.5 pt-1">
              <div className="flex items-center text-accent">
                <Star className="w-3.5 h-3.5 fill-accent" />
              </div>
              <span className="text-xs font-semibold text-charcoal">
                {product.avg_rating ? product.avg_rating.toFixed(1) : "5.0"}
              </span>
              <span className="text-[11px] text-muted-foreground">
                ({product.reviews_count || (product.reviews?.length ?? 1)})
              </span>
            </div>
          </div>

          {/* Pricing & Add to Cart button */}
          <div className="pt-4 border-t border-secondary mt-3 flex items-center justify-between">
            <div className="flex flex-col">
              {hasDiscount ? (
                <div className="flex items-baseline gap-1.5">
                  <span className="text-sm sm:text-base font-bold text-primary">
                    {formatPrice(product.sale_price)}
                  </span>
                  <span className="text-xs text-muted-foreground line-through">
                    {formatPrice(product.base_price)}
                  </span>
                </div>
              ) : (
                <span className="text-sm sm:text-base font-bold text-primary">
                  {formatPrice(product.base_price)}
                </span>
              )}
            </div>

            <button
              onClick={handleQuickAdd}
              disabled={isOutOfStock}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all duration-200 ${
                isOutOfStock
                  ? "bg-secondary text-muted-foreground cursor-not-allowed"
                  : isAdded
                  ? "bg-emerald-700 text-white"
                  : "bg-primary text-secondary hover:bg-primary-800 active:scale-95 shadow-sm"
              }`}
              aria-label="Add to cart"
            >
              {isOutOfStock ? (
                "Sold Out"
              ) : isAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Added
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" /> Add
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={product}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
      />
    </>
  );
}
