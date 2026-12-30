import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { getOrders } from "@/lib/data/store-data";
import { formatPrice, formatDate } from "@/lib/utils";
import {
  PackageCheck,
  Clock,
  ArrowRight,
  Truck,
  ExternalLink,
} from "lucide-react";

export const metadata: Metadata = {
  title: "My Orders | AL-KHUZI",
  description: "Track and view your past orders with AL-KHUZI.",
};

export default async function OrdersHistoryPage() {
  const orders = await getOrders();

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
            Order History & Tracking
          </h1>
          <p className="text-xs sm:text-sm text-charcoal/70">
            View status updates, courier tracking numbers, and order receipts.
          </p>
        </div>

        <div className="space-y-6">
          {orders.map((order) => {
            const isDelivered = order.order_status === "Delivered";
            const isShipped = order.order_status === "Shipped";
            const isProcessing = order.order_status === "Processing";

            return (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-secondary shadow-sm overflow-hidden"
              >
                {/* Order Header */}
                <div className="p-5 sm:p-6 bg-secondary/30 border-b border-secondary flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="font-serif text-lg font-bold text-primary">
                        #{order.order_number}
                      </span>
                      <span
                        className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                          isDelivered
                            ? "bg-emerald-100 text-emerald-800"
                            : isShipped
                            ? "bg-blue-100 text-blue-800"
                            : isProcessing
                            ? "bg-amber-100 text-amber-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {order.order_status}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Placed on {formatDate(order.created_at)}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="text-xs text-muted-foreground block">
                        Total Amount
                      </span>
                      <span className="font-serif text-base font-bold text-primary">
                        {formatPrice(order.total_amount)}
                      </span>
                    </div>

                    <Link
                      href={`/checkout/order-success/${order.order_number}`}
                      className="px-4 py-2 bg-primary text-secondary text-xs font-semibold rounded-lg hover:bg-primary-800 transition-colors flex items-center gap-1"
                    >
                      View Invoice <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Items & Fulfillment Info */}
                <div className="p-6 space-y-4">
                  {/* Courier tracking alert if shipped */}
                  {order.tracking_number && (
                    <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Truck className="w-4 h-4 text-blue-700" />
                        <span>
                          Dispatched via <strong>{order.courier_name || "TCS Express"}</strong>. Tracking #:{" "}
                          <strong className="font-mono">{order.tracking_number}</strong>
                        </span>
                      </div>
                      <span className="text-[11px] font-semibold text-blue-700">
                        In Transit
                      </span>
                    </div>
                  )}

                  {/* Purchased items */}
                  <div className="divide-y divide-secondary">
                    {order.items?.map((it) => (
                      <div
                        key={it.id}
                        className="py-3 flex justify-between items-center text-xs first:pt-0"
                      >
                        <div>
                          <p className="font-bold text-charcoal">
                            {it.product_title}
                          </p>
                          {it.variant_title && (
                            <p className="text-[11px] text-accent-700">
                              {it.variant_title}
                            </p>
                          )}
                          <span className="text-muted-foreground text-[11px]">
                            Qty: {it.quantity} × {formatPrice(it.unit_price)}
                          </span>
                        </div>
                        <span className="font-bold text-charcoal">
                          {formatPrice(it.total_price)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="text-xs text-muted-foreground pt-2 border-t border-secondary flex flex-wrap justify-between items-center">
                    <span>
                      Shipping to: {order.customer_name}, {order.city}
                    </span>
                    <span className="uppercase font-semibold text-[11px] text-charcoal">
                      Payment: {order.payment_method === "cod" ? "Cash on Delivery" : "Bank Transfer"} ({order.payment_status})
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}

