"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  Tag,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/utils";

export function CartPageContent() {
  const {
    items,
    removeItem,
    updateQuantity,
    clearCart,
    subtotal,
    discountAmount,
    shippingFee,
    freeShippingThreshold,
    totalAmount,
    appliedCoupon,
    couponError,
    applyCouponCode,
    removeCoupon,
  } = useCart();

  const [couponInput, setCouponInput] = useState("");
  const [isApplying, setIsApplying] = useState(false);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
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

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-secondary mx-auto flex items-center justify-center text-primary">
          <ShoppingBag className="w-10 h-10 text-primary/60" />
        </div>
        <div className="space-y-2">
          <h1 className="font-serif text-3xl font-bold text-charcoal">
            Your Shopping Bag is Empty
          </h1>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            You haven't added any AL-KHUZI essentials yet. Explore our handcrafted Omani kufis, natural sandalwood tasbihs, and pure non-alcoholic attars.
          </p>
        </div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-secondary font-semibold text-xs uppercase tracking-wider rounded-lg hover:bg-primary-800 transition-colors shadow-md"
        >
          Explore Collection <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary">
          Shopping Bag ({items.reduce((s, i) => s + i.quantity, 0)} Items)
        </h1>
        <p className="text-xs sm:text-sm text-charcoal/70 mt-1">
          Review your items before proceeding to secure checkout.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Items List */}
        <div className="lg:col-span-8 space-y-6">
          {/* Free Shipping Progress */}
          <div className="p-4 rounded-xl bg-white border border-secondary shadow-sm">
            {amountNeededForFreeShipping > 0 ? (
              <div className="space-y-1.5">
                <p className="text-xs text-charcoal/90 flex items-center gap-1.5 font-medium">
                  <Sparkles className="w-4 h-4 text-accent" />
                  Add{" "}
                  <strong className="text-primary">
                    {formatPrice(amountNeededForFreeShipping)}
                  </strong>{" "}
                  more to unlock <strong>FREE Express Delivery</strong> across Pakistan!
                </p>
                <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent transition-all duration-300"
                    style={{ width: `${freeShippingProgress}%` }}
                  />
                </div>
              </div>
            ) : (
              <p className="text-xs text-emerald-800 font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                MashaAllah! You have unlocked FREE Express Delivery on this order.
              </p>
            )}
          </div>

          {/* Items Table/Cards */}
          <div className="bg-white rounded-2xl border border-secondary divide-y divide-secondary overflow-hidden shadow-sm">
            {items.map((item) => (
              <div
                key={item.id}
                className="p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                {/* Product Info */}
                <div className="flex items-center gap-4">
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-secondary shrink-0 border border-secondary">
                    {item.product.images?.[0]?.image_url ? (
                      <Image
                        src={item.product.images[0].image_url}
                        alt={item.product.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">
                        No image
                      </div>
                    )}
                  </div>

                  <div className="space-y-1">
                    <Link
                      href={`/product/${item.product.slug}`}
                      className="font-serif text-base font-bold text-charcoal hover:text-primary transition-colors line-clamp-1"
                    >
                      {item.product.title}
                    </Link>
                    {item.variant && (
                      <p className="text-xs text-accent-700 font-medium">
                        {item.variant.title}
                      </p>
                    )}
                    <p className="text-xs font-bold text-primary">
                      {formatPrice(item.unitPrice)}
                    </p>
                  </div>
                </div>

                {/* Controls & Total */}
                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                  {/* Quantity selector */}
                  <div className="flex items-center border border-secondary rounded-lg bg-white">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2 text-charcoal hover:bg-secondary rounded-l transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-xs font-bold text-charcoal">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 text-charcoal hover:bg-secondary rounded-r transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Subtotal for item */}
                  <span className="font-bold text-sm text-charcoal min-w-[80px] text-right">
                    {formatPrice(item.unitPrice * item.quantity)}
                  </span>

                  {/* Delete button */}
                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-2 text-muted-foreground hover:text-red-600 transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center pt-2">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:text-accent transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Continue Shopping
            </Link>

            <button
              onClick={clearCart}
              className="text-xs font-semibold text-muted-foreground hover:text-red-600 transition-colors"
            >
              Clear Entire Bag
            </button>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-secondary p-6 shadow-sm space-y-6 sticky top-24">
            <h2 className="font-serif text-lg font-bold text-primary pb-3 border-b border-secondary">
              Order Summary
            </h2>

            {/* Promo Code Form */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-charcoal block">
                Discount Coupon
              </label>
              {appliedCoupon ? (
                <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg text-xs text-emerald-800">
                  <div className="flex items-center gap-1.5 font-medium">
                    <Tag className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Coupon <strong>{appliedCoupon.code}</strong> applied</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-emerald-700 hover:text-red-600 font-bold text-[11px]"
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
                    placeholder="e.g. BISMILLAH10"
                    className="flex-1 bg-white border border-secondary rounded-lg px-3 py-2 text-xs uppercase focus:outline-none focus:border-primary"
                  />
                  <button
                    type="submit"
                    disabled={isApplying || !couponInput.trim()}
                    className="px-4 py-2 bg-primary text-secondary text-xs font-semibold rounded-lg hover:bg-primary-800 disabled:opacity-50 transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}
              {couponError && (
                <p className="text-[11px] text-red-600">{couponError}</p>
              )}
            </div>

            {/* Calculations */}
            <div className="space-y-2.5 text-xs text-charcoal/80 border-t border-secondary pt-4">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-bold text-charcoal">
                  {formatPrice(subtotal)}
                </span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Coupon Discount</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Estimated Nationwide Delivery</span>
                <span>
                  {shippingFee === 0 ? (
                    <strong className="text-emerald-700">FREE</strong>
                  ) : (
                    formatPrice(shippingFee)
                  )}
                </span>
              </div>

              <div className="flex justify-between text-base font-bold text-primary pt-3 border-t border-secondary">
                <span>Total Amount</span>
                <span>{formatPrice(totalAmount)}</span>
              </div>
            </div>

            {/* Checkout Action */}
            <Link
              href="/checkout"
              className="w-full py-3.5 bg-primary text-secondary font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-primary-800 active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="text-center text-[11px] text-muted-foreground pt-1">
              🛡️ Guaranteed Halal & Secure Transaction. COD Available.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

