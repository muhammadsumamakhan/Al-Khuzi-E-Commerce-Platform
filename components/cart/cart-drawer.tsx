"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  Tag,
  CheckCircle2,
} from "lucide-react";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const {
    items,
    removeItem,
    updateQuantity,
    subtotal,
    discountAmount,
    shippingFee,
    freeShippingThreshold,
    totalAmount,
    appliedCoupon,
    couponError,
    applyCouponCode,
    removeCoupon,
    isCartOpen,
    setIsCartOpen,
  } = useCart();

  const [couponInput, setCouponInput] = useState("");
  const [isApplying, setIsApplying] = useState(false);

  // Close drawer on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isCartOpen) {
        setIsCartOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    setIsApplying(true);
    await applyCouponCode(couponInput);
    setIsApplying(false);
  };

  const amountNeededForFreeShipping = Math.max(
    0,
    freeShippingThreshold - subtotal
  );
  const freeShippingProgress = Math.min(
    100,
    Math.round((subtotal / freeShippingThreshold) * 100)
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in duration-200">
      {/* Backdrop with smooth blur */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartOpen(false)}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300 ease-out border-l border-[#EFE4D2]">
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-[#EFE4D2] flex items-center justify-between bg-gradient-to-r from-[#9C7A45] to-[#876838] text-white">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 text-[#E2CBA0]" />
              </div>
              <div>
                <h2 className="font-serif text-base sm:text-lg font-bold tracking-wide leading-tight">
                  Your Shopping Bag
                </h2>
                <span className="text-[11px] text-white/80">
                  {items.reduce((s, i) => s + i.quantity, 0)} {items.reduce((s, i) => s + i.quantity, 0) === 1 ? "item" : "items"}
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 transition-all flex items-center justify-center text-white focus:outline-none"
              aria-label="Close cart"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Free Shipping Progress Meter */}
          <div className="bg-[#FBF7F0] px-5 py-3 border-b border-[#EFE4D2]">
            {amountNeededForFreeShipping > 0 ? (
              <div className="space-y-1.5">
                <p className="text-xs text-[#242424]/90 flex items-center gap-1.5 font-medium">
                  <Sparkles className="w-3.5 h-3.5 text-[#9C7A45] shrink-0" />
                  <span>
                    Add{" "}
                    <strong className="text-[#9C7A45] font-bold">
                      {formatPrice(amountNeededForFreeShipping)}
                    </strong>{" "}
                    more for <strong className="text-[#9C7A45]">FREE Express Delivery</strong>!
                  </span>
                </p>
                <div className="w-full h-1.5 bg-[#EFE4D2] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#D4B98A] to-[#9C7A45] transition-all duration-500 rounded-full"
                    style={{ width: `${freeShippingProgress}%` }}
                  />
                </div>
              </div>
            ) : (
              <p className="text-xs text-emerald-800 font-medium flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  MashaAllah! You unlocked <strong>FREE Express Delivery</strong>.
                </span>
              </p>
            )}
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 divide-y divide-[#EFE4D2]">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4 space-y-4">
                <div className="w-20 h-20 rounded-full bg-[#FBF7F0] border border-[#EFE4D2] flex items-center justify-center text-[#9C7A45]">
                  <ShoppingBag className="w-9 h-9 text-[#9C7A45]/70 stroke-[1.5]" />
                </div>
                <div className="space-y-1 max-w-xs">
                  <h3 className="font-serif text-lg font-bold text-[#242424]">
                    Your bag is empty
                  </h3>
                  <p className="text-xs text-[#7A7568] leading-relaxed">
                    Explore our handcrafted Omani kufis, aged sandalwood tasbihs, and pure non-alcoholic attars.
                  </p>
                </div>
                <Link
                  href="/shop"
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-2.5 bg-[#9C7A45] text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#876838] active:scale-95 transition-all shadow-sm"
                >
                  Start Shopping
                </Link>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="py-4 flex gap-4 first:pt-0 group">
                  {/* Thumbnail */}
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#FBF7F0] shrink-0 border border-[#EFE4D2]">
                    {item.product.images?.[0]?.image_url ? (
                      <Image
                        src={item.product.images[0].image_url}
                        alt={item.product.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">
                        No image
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <Link
                          href={`/product/${item.product.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="font-serif text-sm font-semibold text-[#242424] hover:text-[#9C7A45] transition-colors line-clamp-1"
                        >
                          {item.product.title}
                        </Link>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-[#7A7568] hover:text-red-600 active:scale-90 transition-all p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {item.variant && (
                        <p className="text-xs text-[#9C7A45] font-medium mt-0.5">
                          {item.variant.title}
                        </p>
                      )}

                      <p className="text-xs font-bold text-[#9C7A45] mt-1">
                        {formatPrice(item.unitPrice)}
                      </p>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-[#EFE4D2] rounded-lg bg-white overflow-hidden shadow-2xs">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="p-1.5 text-[#242424] hover:bg-[#FBF7F0] active:scale-90 transition-all"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-bold text-[#242424]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="p-1.5 text-[#242424] hover:bg-[#FBF7F0] active:scale-90 transition-all"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-xs font-bold text-[#242424]">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout */}
          {items.length > 0 && (
            <div className="border-t border-[#EFE4D2] p-5 bg-[#FBF7F0]/60 space-y-4">
              {/* Promo Code Input */}
              {appliedCoupon ? (
                <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 rounded-xl text-xs text-emerald-800">
                  <div className="flex items-center gap-1.5 font-medium">
                    <Tag className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Coupon <strong>{appliedCoupon.code}</strong> applied</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-emerald-700 hover:text-red-600 active:scale-95 font-semibold text-[11px] transition-colors"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    placeholder="Coupon (e.g. BISMILLAH10)"
                    className="flex-1 bg-white border border-[#EFE4D2] rounded-xl px-3.5 py-2 text-xs text-[#242424] uppercase placeholder:normal-case focus:outline-none focus:ring-1 focus:ring-[#9C7A45] focus:border-[#9C7A45] transition-all"
                  />
                  <button
                    type="submit"
                    disabled={isApplying || !couponInput.trim()}
                    className="px-4 py-2 bg-[#9C7A45] text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#876838] active:scale-95 disabled:opacity-50 transition-all shadow-xs"
                  >
                    Apply
                  </button>
                </form>
              )}
              {couponError && (
                <p className="text-[11px] text-red-600 -mt-2 font-medium">{couponError}</p>
              )}

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-[#242424]/80 border-t border-[#EFE4D2] pt-3">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-[#242424]">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount</span>
                    <span className="font-semibold">
                      -{formatPrice(discountAmount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Estimated Delivery</span>
                  <span className="font-medium">
                    {shippingFee === 0 ? (
                      <span className="text-emerald-700 font-semibold">FREE</span>
                    ) : (
                      formatPrice(shippingFee)
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#9C7A45] pt-2 border-t border-[#EFE4D2]">
                  <span>Total Amount</span>
                  <span>{formatPrice(totalAmount)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-1">
                <Link
                  href="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full py-3.5 bg-gradient-to-r from-[#9C7A45] to-[#876838] hover:from-[#B5935A] hover:to-[#9C7A45] text-white font-bold text-xs uppercase tracking-wider rounded-xl active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/cart"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full py-2.5 text-center text-xs font-semibold text-[#9C7A45] hover:text-[#876838] hover:bg-white rounded-xl border border-[#EFE4D2] active:scale-[0.98] transition-all block"
                >
                  View Full Cart Page
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
