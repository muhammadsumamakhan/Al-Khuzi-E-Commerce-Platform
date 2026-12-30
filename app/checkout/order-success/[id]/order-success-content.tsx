"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import {
  CheckCircle2,
  Printer,
  ShoppingBag,
  MessageCircle,
  Truck,
  Building2,
  Clock,
  ArrowRight,
} from "lucide-react";
import { Order } from "@/types/database";
import { formatPrice, formatDate } from "@/lib/utils";

export function OrderSuccessContent({
  order,
  whatsappNumber = "923008472910",
}: {
  order: Order;
  whatsappNumber?: string;
}) {
  useEffect(() => {
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#9C7A45", "#D4B98A", "#FBF7F0", "#25D366"],
      });
    } catch {
      // Ignore if canvas-confetti unsupported
    }
  }, []);

  const whatsappMessage = `Assalam-o-Alaikum, I have placed Order #${order.order_number} for PKR ${order.total_amount}. Customer: ${order.customer_name}. Please confirm dispatch!`;
  const cleanPhone = whatsappNumber.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 sm:py-16 space-y-8">
      {/* Success Hero Header */}
      <div className="text-center space-y-3">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center shadow-md animate-in zoom-in">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <span className="text-xs uppercase tracking-[0.25em] text-accent font-semibold block">
          JazakAllah Khair for your order
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary">
          Order Confirmed!
        </h1>
        <p className="text-sm text-charcoal/70 max-w-md mx-auto">
          We have received your order. A representative will contact you shortly to verify dispatch.
        </p>
      </div>

      {/* Main Order Card */}
      <div className="bg-white rounded-2xl border border-secondary shadow-lg overflow-hidden">
        {/* Order Meta Bar */}
        <div className="p-5 sm:p-6 bg-primary text-secondary flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs text-secondary/70 block uppercase tracking-wider">
              Order Reference Number
            </span>
            <span className="font-serif text-xl sm:text-2xl font-bold text-accent tracking-wider">
              #{order.order_number}
            </span>
          </div>

          <div className="text-right">
            <span className="text-xs text-secondary/70 block">Date Placed</span>
            <span className="text-xs font-semibold">
              {formatDate(order.created_at)}
            </span>
          </div>
        </div>

        {/* Order Details Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Status & Payment Method info */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-secondary/30 border border-secondary text-xs">
            <div>
              <span className="text-muted-foreground block">Order Status</span>
              <span className="font-bold text-primary flex items-center gap-1 mt-0.5">
                <Clock className="w-3.5 h-3.5 text-accent" />
                {order.order_status}
              </span>
            </div>

            <div>
              <span className="text-muted-foreground block">Payment Method</span>
              <span className="font-bold text-charcoal uppercase mt-0.5 block">
                {order.payment_method === "cod"
                  ? "Cash on Delivery (COD)"
                  : "Meezan Bank Transfer"}
              </span>
            </div>

            <div>
              <span className="text-muted-foreground block">Payment Status</span>
              <span
                className={`font-bold mt-0.5 inline-block px-2 py-0.5 rounded text-[11px] ${
                  order.payment_status === "Paid"
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                {order.payment_status}
              </span>
            </div>
          </div>

          {/* Delivery & Customer Info */}
          <div className="space-y-2 text-xs text-charcoal/80 border-t border-secondary pt-4">
            <h3 className="font-serif text-sm font-bold text-primary">
              Delivery Destination
            </h3>
            <p>
              <strong>Recipient:</strong> {order.customer_name} ({order.customer_phone})
            </p>
            <p>
              <strong>Shipping Address:</strong> {order.shipping_address}, {order.city}
              {order.postal_code ? `, ${order.postal_code}` : ""}, Pakistan
            </p>
            {order.order_notes && (
              <p>
                <strong>Delivery Instructions:</strong> {order.order_notes}
              </p>
            )}
          </div>

          {/* Bank Transfer Instructions if Bank selected */}
          {order.payment_method === "bank_transfer" && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs space-y-1.5 text-emerald-900">
              <h4 className="font-bold flex items-center gap-1.5 text-emerald-800">
                <Building2 className="w-4 h-4 text-accent" />
                Meezan Bank Islamic Account Details
              </h4>
              <p>Please transfer <strong>{formatPrice(order.total_amount)}</strong> to:</p>
              <p><strong>Bank:</strong> Meezan Bank Limited</p>
              <p><strong>Title:</strong> AL-KHUZI ISLAMIC ESSENTIALS</p>
              <p><strong>Account #:</strong> 02010103984712</p>
              <p><strong>IBAN:</strong> PK44MEZN0002010103984712</p>
              <p className="text-[11px] text-emerald-700 pt-1 font-medium">
                Once transferred, kindly WhatsApp the transaction receipt to +92 300 8472910 along with order reference #{order.order_number}.
              </p>
            </div>
          )}

          {/* Purchased Items Table */}
          <div className="space-y-3 border-t border-secondary pt-4">
            <h3 className="font-serif text-sm font-bold text-primary">
              Purchased Essentials
            </h3>
            <div className="divide-y divide-secondary border border-secondary rounded-xl overflow-hidden">
              {order.items?.map((it) => (
                <div
                  key={it.id}
                  className="p-3.5 flex justify-between items-center text-xs bg-white"
                >
                  <div>
                    <p className="font-bold text-charcoal">{it.product_title}</p>
                    {it.variant_title && (
                      <p className="text-[11px] text-accent-700">
                        {it.variant_title}
                      </p>
                    )}
                    <span className="text-[11px] text-muted-foreground">
                      Qty: {it.quantity} × {formatPrice(it.unit_price)}
                    </span>
                  </div>
                  <span className="font-bold text-charcoal">
                    {formatPrice(it.total_price)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Financial Totals */}
          <div className="space-y-1.5 text-xs text-charcoal/80 border-t border-secondary pt-4">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>{formatPrice(order.subtotal)}</span>
            </div>
            {order.discount_amount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <span>Discount Applied:</span>
                <span>-{formatPrice(order.discount_amount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Shipping Fee:</span>
              <span>
                {order.shipping_fee === 0 ? "FREE" : formatPrice(order.shipping_fee)}
              </span>
            </div>
            <div className="flex justify-between text-base font-bold text-primary pt-2 border-t border-secondary">
              <span>Total Amount:</span>
              <span>{formatPrice(order.total_amount)}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons Footer */}
        <div className="p-6 bg-secondary/30 border-t border-secondary flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <button
              onClick={() => window.print()}
              className="px-4 py-2 bg-white border border-secondary rounded-lg text-xs font-semibold text-charcoal hover:bg-secondary transition-colors flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" /> Print Invoice
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-[#25D366] text-white rounded-lg text-xs font-semibold hover:bg-[#20ba5a] transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" /> WhatsApp
              Confirmation
            </a>
          </div>

          <Link
            href="/shop"
            className="px-6 py-2 bg-primary text-secondary rounded-lg text-xs font-semibold hover:bg-primary-800 transition-colors flex items-center gap-1"
          >
            Continue Shopping <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

