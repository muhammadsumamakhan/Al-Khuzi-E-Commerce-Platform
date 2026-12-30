"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  X,
  Star,
  ShoppingBag,
  Check,
  ChevronRight,
  Plus,
  Minus,
} from "lucide-react";
import { Product, ProductVariant } from "@/types/database";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/utils";
import { ProductImagePlaceholder } from "@/components/common/image-placeholder";

export function QuickViewModal({
  product,
  isOpen,
  onClose,
}: {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}) {
  const { addItem } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    product.variants && product.variants.length > 0 ? product.variants[0] : null
  );
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  // Close on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const primaryImage =
    product.images?.find((img) => img.is_primary)?.image_url ||
    product.images?.[0]?.image_url ||
    "";

  const basePrice = product.sale_price ?? product.base_price;
  const currentPrice = basePrice + (selectedVariant?.price_adjustment || 0);
  const originalPrice = product.sale_price
    ? product.base_price + (selectedVariant?.price_adjustment || 0)
    : null;

  const isOutOfStock =
    (selectedVariant ? selectedVariant.stock_quantity : product.stock_quantity) <=
    0;
  const availableStock = selectedVariant
    ? selectedVariant.stock_quantity
    : product.stock_quantity;

  const handleAdd = () => {
    addItem(product, selectedVariant, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="relative bg-white w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl border border-[#EFE4D2] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/95 backdrop-blur-xs shadow-md border border-[#EFE4D2] flex items-center justify-center text-[#242424] hover:text-[#9C7A45] hover:border-[#D4B98A] active:scale-90 transition-all focus:outline-none"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image */}
          <div className="relative aspect-square md:aspect-auto w-full h-64 md:h-full bg-[#FBF7F0]">
            {primaryImage ? (
              <Image
                src={primaryImage}
                alt={product.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            ) : (
              <ProductImagePlaceholder label="Upload Photo" />
            )}
            {product.is_bestseller && (
              <span className="absolute top-3.5 left-3.5 bg-[#9C7A45] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-sm">
                Best Seller
              </span>
            )}
          </div>

          {/* Details */}
          <div className="p-6 flex flex-col justify-between space-y-4">
            <div>
              {product.category && (
                <span className="text-[10px] uppercase tracking-widest text-[#9C7A45] font-bold">
                  {product.category.name}
                </span>
              )}

              <h3 className="font-serif text-xl font-bold text-[#242424] mt-1 leading-snug">
                {product.title}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-1.5 mt-1.5">
                <div className="flex text-[#D4B98A]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#D4B98A]" />
                  ))}
                </div>
                <span className="text-xs font-bold text-[#242424]">
                  {product.avg_rating?.toFixed(1) || "5.0"}
                </span>
                <span className="text-[11px] text-[#7A7568]">
                  ({product.reviews_count || 1} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-2 mt-3">
                <span className="font-serif text-2xl font-bold text-[#9C7A45]">
                  {formatPrice(currentPrice)}
                </span>
                {originalPrice && (
                  <span className="text-sm text-[#8C877D] line-through">
                    {formatPrice(originalPrice)}
                  </span>
                )}
              </div>

              {/* Variants Selector */}
              {product.variants && product.variants.length > 0 && (
                <div className="mt-4 space-y-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#242424]">
                    Select Option:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {product.variants.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVariant(v)}
                        className={`px-3 py-1.5 text-xs rounded-lg border font-semibold active:scale-95 transition-all ${
                          selectedVariant?.id === v.id
                            ? "border-[#9C7A45] bg-[#9C7A45] text-white shadow-xs"
                            : "border-[#EFE4D2] bg-white hover:border-[#D4B98A] hover:bg-[#FBF7F0] text-[#242424]"
                        }`}
                      >
                        {v.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="mt-4 flex items-center gap-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#242424]">
                  Qty:
                </span>
                <div className="flex items-center border border-[#EFE4D2] rounded-lg bg-white overflow-hidden shadow-2xs">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1.5 text-[#242424] hover:bg-[#FBF7F0] active:scale-90 transition-all"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-8 text-center text-xs font-bold text-[#242424]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity(Math.min(availableStock, quantity + 1))
                    }
                    className="p-1.5 text-[#242424] hover:bg-[#FBF7F0] active:scale-90 transition-all"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-2 pt-3 border-t border-[#EFE4D2]">
              <button
                onClick={handleAdd}
                disabled={isOutOfStock}
                className={`w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-md ${
                  isOutOfStock
                    ? "bg-[#F5EDE0] text-[#8C877D] cursor-not-allowed"
                    : isAdded
                    ? "bg-emerald-700 text-white"
                    : "bg-gradient-to-r from-[#9C7A45] to-[#876838] hover:from-[#B5935A] hover:to-[#9C7A45] text-white"
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4" /> Added to Shopping Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" /> Quick Add to Bag
                  </>
                )}
              </button>

              <Link
                href={`/product/${product.slug}`}
                onClick={onClose}
                className="w-full py-2 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-center text-[#9C7A45] hover:text-[#876838] hover:bg-[#FBF7F0] flex items-center justify-center gap-1 active:scale-95 transition-all"
              >
                <span>View Full Product Specifications</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
