"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Printer,
  Save,
  Truck,
  CheckCircle,
  Building2,
  Phone,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";
import { Order, OrderStatus, PaymentStatus } from "@/types/database";
import { formatPrice, formatDate } from "@/lib/utils";
import { updateOrderStatus } from "@/lib/data/store-data";

export function OrderDetailManager({
  initialOrder,
}: {
  initialOrder: Order;
}) {
  const [order, setOrder] = useState<Order>(initialOrder);
  const [orderStatus, setOrderStatus] = useState<OrderStatus>(order.order_status);
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>(
    order.payment_status
  );
  const [trackingNumber, setTrackingNumber] = useState(
    order.tracking_number || ""
  );
  const [courierName, setCourierName] = useState(
    order.courier_name || "TCS Express"
  );
  const [adminNotes, setAdminNotes] = useState(order.admin_notes || "");
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveSuccess(false);

    try {
      const updated = await updateOrderStatus(order.id, {
        order_status: orderStatus,
        payment_status: paymentStatus,
        tracking_number: trackingNumber,
        courier_name: courierName,
        admin_notes: adminNotes,
      });

      if (updated) {
        setOrder(updated);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      }
    } catch (err: any) {
      alert("Failed to update order: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Top action header */}
      <div className="flex items-center justify-between pb-4 border-b border-secondary">
        <Link
          href="/admin/orders"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Orders
        </Link>

        <button
          onClick={() => window.print()}
          className="px-4 py-2 bg-white border border-secondary rounded-lg text-xs font-semibold text-charcoal hover:bg-secondary transition-colors flex items-center gap-1.5 shadow-sm"
        >
          <Printer className="w-3.5 h-3.5 text-accent" /> Print Official Invoice
        </button>
      </div>

      {saveSuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>Order fulfillment & payment details updated successfully.</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Order Info & Items */}
        <div className="lg:col-span-8 space-y-6">
          {/* Order Header Card */}
          <div className="bg-white rounded-2xl border border-secondary p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-secondary">
              <div>
                <span className="text-xs text-muted-foreground uppercase tracking-wider block">
                  Consignment
                </span>
                <h2 className="font-serif text-2xl font-bold text-primary">
                  Order #{order.order_number}
                </h2>
              </div>
              <div className="text-right text-xs">
                <span className="text-muted-foreground block">Placed On</span>
                <span className="font-semibold text-charcoal">
                  {formatDate(order.created_at)}
                </span>
              </div>
            </div>

            {/* Customer Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <span className="font-bold text-muted-foreground uppercase text-[10px]">
                  Patron Information
                </span>
                <p className="font-bold text-charcoal text-sm">
                  {order.customer_name}
                </p>
                <p className="text-muted-foreground flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-accent" /> {order.customer_phone}
                </p>
                {order.customer_email && (
                  <p className="text-muted-foreground flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-accent" /> {order.customer_email}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <span className="font-bold text-muted-foreground uppercase text-[10px]">
                  Delivery Address
                </span>
                <p className="text-charcoal flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>
                    {order.shipping_address}, {order.city}
                    {order.postal_code ? `, ${order.postal_code}` : ""}, Pakistan
                  </span>
                </p>
                {order.order_notes && (
                  <p className="text-accent-700 italic pt-1">
                    "{order.order_notes}"
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Purchased Items Table */}
          <div className="bg-white rounded-2xl border border-secondary p-6 shadow-sm space-y-4">
            <h3 className="font-serif text-base font-bold text-primary pb-3 border-b border-secondary">
              Line Items ({order.items?.length || 0})
            </h3>

            <div className="divide-y divide-secondary">
              {order.items?.map((it) => (
                <div
                  key={it.id}
                  className="py-3.5 flex justify-between items-center text-xs first:pt-0"
                >
                  <div className="space-y-0.5">
                    <p className="font-bold text-charcoal text-sm">
                      {it.product_title}
                    </p>
                    {it.variant_title && (
                      <p className="text-accent-700 font-medium">
                        {it.variant_title}
                      </p>
                    )}
                    <p className="text-muted-foreground font-mono text-[11px]">
                      SKU: {it.product_sku || "N/A"} • Qty: {it.quantity} × {formatPrice(it.unit_price)}
                    </p>
                  </div>
                  <span className="font-bold text-primary text-sm">
                    {formatPrice(it.total_price)}
                  </span>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="space-y-2 text-xs text-charcoal/80 border-t border-secondary pt-4">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>{formatPrice(order.subtotal)}</span>
              </div>
              {order.discount_amount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Coupon Discount:</span>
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
        </div>

        {/* Right: Fulfillment & Status Controls Form */}
        <div className="lg:col-span-4 space-y-6">
          <form
            onSubmit={handleUpdate}
            className="bg-white rounded-2xl border border-secondary p-6 shadow-sm space-y-5"
          >
            <h3 className="font-serif text-base font-bold text-primary pb-3 border-b border-secondary flex items-center gap-2">
              <Truck className="w-4 h-4 text-accent" /> Fulfillment Controls
            </h3>

            {/* Order Status */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-charcoal">
                Order Status
              </label>
              <select
                value={orderStatus}
                onChange={(e) => setOrderStatus(e.target.value as OrderStatus)}
                className="w-full px-3 py-2 text-xs bg-white border border-secondary rounded-lg font-semibold"
              >
                <option value="Pending">Pending Review</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Processing">Processing (Packaging)</option>
                <option value="Shipped">Shipped (In Transit)</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
                <option value="Returned">Returned</option>
              </select>
            </div>

            {/* Payment Status */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-charcoal">
                Payment Status ({order.payment_method.toUpperCase()})
              </label>
              <select
                value={paymentStatus}
                onChange={(e) =>
                  setPaymentStatus(e.target.value as PaymentStatus)
                }
                className="w-full px-3 py-2 text-xs bg-white border border-secondary rounded-lg font-semibold"
              >
                <option value="Unpaid">Unpaid</option>
                <option value="Paid">Paid</option>
                <option value="Refunded">Refunded</option>
              </select>
            </div>

            {/* Courier Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-charcoal">
                Courier Partner
              </label>
              <select
                value={courierName}
                onChange={(e) => setCourierName(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-secondary rounded-lg"
              >
                <option value="TCS Express">TCS Express</option>
                <option value="Leopard Courier">Leopard Courier</option>
                <option value="Call Courier">Call Courier</option>
                <option value="M&P Express">M&P Express</option>
                <option value="Trax Logistics">Trax Logistics</option>
              </select>
            </div>

            {/* Tracking Number */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-charcoal">
                Courier Consignment / Tracking #
              </label>
              <input
                type="text"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                placeholder="e.g. TCS-928192841"
                className="w-full px-3 py-2 text-xs bg-white border border-secondary rounded-lg font-mono"
              />
            </div>

            {/* Admin Internal Notes */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-charcoal">
                Internal Administrative Notes
              </label>
              <textarea
                rows={3}
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Notes visible only to staff..."
                className="w-full px-3 py-2 text-xs bg-white border border-secondary rounded-lg"
              />
            </div>

            <button
              type="submit"
              disabled={isSaving}
              className="w-full py-3 bg-primary text-secondary font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-primary-800 transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
            >
              <Save className="w-4 h-4 text-accent" />
              {isSaving ? "Saving Updates..." : "Save Order Changes"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

