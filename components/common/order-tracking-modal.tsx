"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  X,
  Clock,
  Printer,
  MessageCircle,
  ArrowRight,
  Search,
  Loader2,
  AlertCircle,
  Truck,
} from "lucide-react";
import { Order } from "@/types/database";
import { formatPrice, formatDate } from "@/lib/utils";

export function OrderTrackingModal({
  isOpen,
  onClose,
  initialOrderNumber = "",
  whatsappNumber = "923008472910",
}: {
  isOpen: boolean;
  onClose: () => void;
  initialOrderNumber?: string;
  whatsappNumber?: string;
}) {
  const [query, setQuery] = useState(initialOrderNumber);
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchOrder = useCallback(async (orderNum: string) => {
    const clean = orderNum.replace(/^#/, "").trim();
    if (!clean) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/orders/track?orderNumber=${encodeURIComponent(clean)}`
      );
      const data = await res.json();
      if (!res.ok || !data.order) {
        setOrder(null);
        setError(data.error || `Order #${clean} not found.`);
      } else {
        setOrder(data.order as Order);
      }
    } catch {
      setOrder(null);
      setError("Network error while looking up your order. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Load initial order whenever modal opens with an order number
  useEffect(() => {
    if (!isOpen) return;
    setQuery(initialOrderNumber);
    if (initialOrderNumber.trim()) {
      fetchOrder(initialOrderNumber);
    } else {
      setOrder(null);
      setError(null);
    }
  }, [isOpen, initialOrderNumber, fetchOrder]);

  // Close on ESC
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    fetchOrder(query);
  };

  const cleanPhone = whatsappNumber.replace(/[^0-9]/g, "");
  const whatsappUrl = order
    ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
        `Assalam-o-Alaikum AL-KHUZI! I would like to check/confirm my order #${order.order_number} (Total: ${formatPrice(order.total_amount)}).`
      )}`
    : "#";

  const paymentBadgeColor =
    order?.payment_status === "Paid"
      ? "bg-emerald-100 text-emerald-800"
      : order?.payment_status === "Refunded"
      ? "bg-red-100 text-red-700"
      : "bg-amber-100 text-amber-800";

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`relative bg-white w-full ${
          order ? "max-w-lg" : "max-w-md"
        } rounded-2xl overflow-hidden shadow-2xl border border-[#EFE4D2] animate-in zoom-in-95 duration-200 my-auto max-h-[92vh] flex flex-col transition-all`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close tracking popup"
          className="absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Top Champagne Gold Header (Matches reference screenshot) */}
        <div className="bg-gradient-to-r from-[#9C7A45] via-[#8B6B3B] to-[#9C7A45] px-5 sm:px-6 py-4 sm:py-5 text-white shrink-0">
          {order ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pr-8">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#FBF7F0]/80 font-semibold">
                  ORDER REFERENCE NUMBER
                </p>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#E2CBA0] tracking-wide mt-0.5">
                  #{order.order_number}
                </h2>
              </div>
              <div className="sm:text-right">
                <p className="text-[10px] text-[#FBF7F0]/75">Date Placed</p>
                <p className="text-xs sm:text-sm font-bold text-white">
                  {formatDate(order.created_at)}
                </p>
              </div>
            </div>
          ) : (
            <div className="pr-8">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#E2CBA0] font-bold flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5" /> Live Order Tracking
              </p>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-white mt-0.5">
                Track Your AL-KHUZI Order
              </h2>
            </div>
          )}
        </div>

        {/* Scrollable Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {/* Quick Search Bar (always shown when no order yet, or when searching another order) */}
          {!order && (
            <form onSubmit={handleSearchSubmit} className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7A7568]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Enter Order # (e.g. AK-2026-4542)"
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-[#FBF7F0]/60 text-[#242424] rounded-xl border border-[#EFE4D2] focus:outline-none focus:border-[#9C7A45] focus:ring-1 focus:ring-[#9C7A45]"
                />
              </div>
              <button
                type="submit"
                disabled={loading || !query.trim()}
                className="px-5 py-2.5 bg-[#9C7A45] hover:bg-[#876838] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all disabled:opacity-50 shrink-0"
              >
                {loading ? "Checking..." : "Track"}
              </button>
            </form>
          )}

          {loading && (
            <div className="py-10 flex flex-col items-center justify-center gap-2 text-xs text-[#7A7568]">
              <Loader2 className="w-6 h-6 text-[#9C7A45] animate-spin" />
              <span>Fetching live order details...</span>
            </div>
          )}

          {error && !loading && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Full Order Tracking Card matching Reference Screenshot */}
          {order && !loading && (
            <>
              {/* 1. Order Status | Payment Method | Payment Status Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-[#FBF7F0]/70 border border-[#EFE4D2]">
                <div>
                  <p className="text-[11px] text-[#7A7568]">Order Status</p>
                  <p className="text-xs sm:text-sm font-bold text-[#9C7A45] flex items-center gap-1.5 mt-1">
                    <Clock className="w-3.5 h-3.5 text-[#9C7A45]" />
                    <span>{order.order_status}</span>
                  </p>
                  {order.tracking_number && (
                    <p className="text-[10px] font-mono text-[#7A7568] mt-1">
                      {order.courier_name ? `${order.courier_name}: ` : "Tracking: "}
                      <strong>{order.tracking_number}</strong>
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-[11px] text-[#7A7568]">Payment Method</p>
                  <p className="text-xs sm:text-sm font-bold text-[#242424] mt-1 uppercase">
                    {order.payment_method === "cod"
                      ? "CASH ON DELIVERY (COD)"
                      : "BANK TRANSFER"}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] text-[#7A7568]">Payment Status</p>
                  <span
                    className={`inline-block mt-1 text-[11px] font-bold px-2.5 py-0.5 rounded-md ${paymentBadgeColor}`}
                  >
                    {order.payment_status}
                  </span>
                </div>
              </div>

              {/* 2. Delivery Destination */}
              <div className="space-y-1.5 pb-4 border-b border-[#EFE4D2]">
                <h3 className="font-serif text-sm font-bold text-[#9C7A45]">
                  Delivery Destination
                </h3>
                <p className="text-xs text-[#242424]">
                  <strong>Recipient:</strong> {order.customer_name} (
                  {order.customer_phone})
                </p>
                <p className="text-xs text-[#242424]">
                  <strong>Shipping Address:</strong> {order.shipping_address}
                  {order.city &&
                  !order.shipping_address
                    .toLowerCase()
                    .includes(order.city.toLowerCase())
                    ? `, ${order.city}`
                    : ""}
                  {order.postal_code ? `, ${order.postal_code}` : ""}
                  {!order.shipping_address.toLowerCase().includes("pakistan")
                    ? ", Pakistan"
                    : ""}
                </p>
              </div>

              {/* 3. Purchased Essentials */}
              <div className="space-y-2.5">
                <h3 className="font-serif text-sm font-bold text-[#9C7A45]">
                  Purchased Essentials
                </h3>
                <div className="space-y-2">
                  {order.items && order.items.length > 0 ? (
                    order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-4 p-3.5 rounded-xl bg-[#FBF7F0]/50 border border-[#EFE4D2]"
                      >
                        <div className="space-y-0.5">
                          <p className="font-serif text-xs sm:text-sm font-bold text-[#242424]">
                            {item.product_title}
                          </p>
                          {item.variant_title && (
                            <p className="text-[11px] font-medium text-[#9C7A45]">
                              {item.variant_title}
                            </p>
                          )}
                          <p className="text-[11px] text-[#7A7568]">
                            Qty: {item.quantity} × {formatPrice(item.unit_price)}
                          </p>
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-[#242424] shrink-0">
                          {formatPrice(item.total_price)}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-[#7A7568]">
                      Order items verified in system.
                    </p>
                  )}
                </div>
              </div>

              {/* 4. Totals Breakdown */}
              <div className="space-y-1.5 pt-3 border-t border-[#EFE4D2] text-xs">
                <div className="flex justify-between text-[#5A5346]">
                  <span>Subtotal:</span>
                  <span className="font-medium text-[#242424]">
                    {formatPrice(order.subtotal)}
                  </span>
                </div>
                {Number(order.discount_amount) > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount:</span>
                    <span className="font-semibold">
                      -{formatPrice(order.discount_amount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-[#5A5346]">
                  <span>Shipping Fee:</span>
                  <span className="font-medium text-[#242424]">
                    {Number(order.shipping_fee) === 0
                      ? "FREE"
                      : formatPrice(order.shipping_fee)}
                  </span>
                </div>
                <div className="flex justify-between items-baseline pt-2 border-t border-[#EFE4D2] text-sm sm:text-base font-bold text-[#9C7A45]">
                  <span className="font-serif">Total Amount:</span>
                  <span className="font-serif">
                    {formatPrice(order.total_amount)}
                  </span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Bottom Footer Actions (Matches Reference Screenshot) */}
        {order && !loading && (
          <div className="px-5 sm:px-6 py-4 bg-[#FBF7F0]/60 border-t border-[#EFE4D2] flex flex-wrap items-center justify-between gap-2.5 shrink-0">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3.5 py-2 rounded-lg bg-white border border-[#EFE4D2] hover:border-[#9C7A45] text-xs font-semibold text-[#242424] flex items-center gap-1.5 shadow-2xs active:scale-95 transition-all"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Invoice</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg bg-[#25D366] hover:bg-[#1fb857] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Confirmation</span>
              </a>
            </div>

            <Link
              href="/shop"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-[#9C7A45] hover:bg-[#876838] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
            >
              <span>Continue Shopping</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
