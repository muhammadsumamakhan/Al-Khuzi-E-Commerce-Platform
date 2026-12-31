"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Check, Star, Eye } from "lucide-react";
import { Product } from "@/types/database";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { ProductImagePlaceholder } from "@/components/common/image-placeholder";
import { QuickViewModal } from "./quick-view-modal";

function formatCompactRs(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || isNaN(amount)) return "Rs 0";
  return `Rs ${Math.round(amount).toLocaleString("en-PK")}`;
}

export function ProductCard({
  product,
  compact = false,
}: {
  product: Product;
  compact?: boolean;
}) {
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

    const firstVariant =
      product.variants && product.variants.length > 0
        ? product.variants[0]
        : null;

    addItem(product, firstVariant, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1800);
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
  const ratingVal = product.avg_rating ? Number(product.avg_rating.toFixed(1)) : 5;
  const reviewsCount = product.reviews_count || product.reviews?.length || 1;

  return (
    <>
      <div className="group relative bg-white rounded-2xl overflow-hidden border border-[#EFE4D2] hover:border-[#D4B98A] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
        {/* Top Image Area — Full-bleed square matching reference */}
        <Link
          href={`/product/${product.slug}`}
          className={`relative block ${
            compact ? "aspect-[5/4]" : "aspect-square"
          } w-full overflow-hidden bg-[#FBF7F0]`}
        >
          {/* Top-left Badges Overlay (19% OFF, BEST SELLER, Low Stock, Sold Out) */}
          <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1">
            {hasDiscount && (
              <span className="bg-red-700 text-white text-[9px] font-bold px-2 py-0.5 rounded tracking-wider uppercase shadow-sm">
                {discountPercent}% OFF
              </span>
            )}
            {product.is_bestseller && (
              <span className="bg-accent text-primary text-[9px] font-bold px-2 py-0.5 rounded tracking-wider uppercase shadow-sm">
                Best Seller
              </span>
            )}
            {isLowStock && (
              <span className="bg-amber-600 text-white text-[9px] font-bold px-2 py-0.5 rounded tracking-wider uppercase shadow-sm">
                Only {product.stock_quantity} Left
              </span>
            )}
            {isOutOfStock && (
              <span className="bg-charcoal text-white text-[9px] font-bold px-2 py-0.5 rounded tracking-wider uppercase shadow-sm">
                Sold Out
              </span>
            )}
          </div>

          {primaryImage ? (
            <Image
              src={primaryImage}
              alt={product.title}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
            />
          ) : (
            <ProductImagePlaceholder label="Upload Photo" />
          )}

          {/* Subtle Quick View bar on desktop hover */}
          <div
            onClick={handleQuickViewClick}
            className="hidden sm:flex absolute inset-x-0 bottom-0 bg-[#9C7A45]/90 text-white text-[11px] font-semibold py-1.5 justify-center items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer"
          >
            <Eye className="w-3 h-3 text-[#E2CBA0]" />
            <span>Quick View</span>
          </div>
        </Link>

        {/* Bottom Content Area — Exact compact layout & height matching reference */}
        <div
          className={`${
            compact ? "p-2.5" : "p-3.5"
          } flex-1 flex flex-col justify-between`}
        >
          <div>
            {/* 1. Category Label */}
            <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-[#9C7A45] truncate">
              {product.category?.name || "AL-KHUZI"}
            </p>

            {/* 2. Product Title (2-line max) */}
            <Link
              href={`/product/${product.slug}`}
              className={`block font-sans text-xs sm:text-[13px] font-bold text-[#1F1F1F] group-hover:text-[#9C7A45] transition-colors leading-snug line-clamp-2 ${
                compact ? "mt-0.5 min-h-[2rem]" : "mt-1 min-h-[2.25rem]"
              }`}
            >
              {product.title}
            </Link>

            {/* 3. Star Rating */}
            <div className={`flex items-center gap-1 ${compact ? "mt-1" : "mt-1.5"}`}>
              <Star className="w-3.5 h-3.5 fill-[#D4B98A] text-[#D4B98A]" />
              <span className="text-xs font-bold text-[#242424]">
                {ratingVal}
              </span>
              <span className="text-[11px] text-[#8C877D]">({reviewsCount})</span>
            </div>
          </div>

          {/* 4. Bottom Row: Stacked Price on Left + Wishlist & Cart Icon Buttons on Right */}
          <div className={`${compact ? "mt-2" : "mt-3"} flex items-end justify-between gap-2`}>
            <div className="flex flex-col leading-tight min-w-0">
              <span className="text-sm sm:text-[15px] font-extrabold text-[#1F1F1F] truncate">
                {formatCompactRs(hasDiscount ? product.sale_price : product.base_price)}
              </span>
              {hasDiscount ? (
                <span className="text-[11px] text-[#8C877D] line-through mt-0.5 truncate">
                  {formatCompactRs(product.base_price)}
                </span>
              ) : (
                <span className="text-[11px] text-transparent select-none mt-0.5">
                  &nbsp;
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={handleWishlistToggle}
                className="w-8 h-8 rounded-xl border border-[#EFE4D2] bg-white hover:border-[#D4B98A] hover:bg-[#FBF7F0] flex items-center justify-center active:scale-90 transition-all"
                aria-label="Add to Wishlist"
              >
                <Heart
                  className={`w-4 h-4 transition-colors ${isFavorited
                    ? "fill-red-500 text-red-500"
                    : "text-[#242424]"
                    }`}
                />
              </button>

              <button
                onClick={handleQuickAdd}
                disabled={isOutOfStock}
                className={`w-8 h-8 rounded-xl flex items-center justify-center active:scale-90 transition-all shadow-sm ${isOutOfStock
                  ? "bg-[#F5EDE0] text-[#8C877D] cursor-not-allowed"
                  : isAdded
                    ? "bg-emerald-600 text-white"
                    : "bg-[#9C7A45] hover:bg-[#876838] text-white"
                  }`}
                aria-label="Add to cart"
              >
                {isAdded ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <ShoppingBag className="w-4 h-4" />
                )}
              </button>
            </div>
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
