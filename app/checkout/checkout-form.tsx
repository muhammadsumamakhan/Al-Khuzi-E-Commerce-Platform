"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  ShieldCheck,
  Truck,
  CreditCard,
  Building2,
  Lock,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Phone,
  Copy,
  Check,
  Package,
  ShoppingBag,
  Sparkles,
  Download,
} from "lucide-react";
import confetti from "canvas-confetti";
import { useCart } from "@/context/cart-context";
import { useAuth } from "@/context/auth-context";
import { formatPrice } from "@/lib/utils";
import { processCheckout } from "@/app/actions/checkout";
import { OrderTrackingModal } from "@/components/common/order-tracking-modal";

const checkoutFormSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  phoneNumber: z
    .string()
    .min(10, "Please provide a valid phone number (e.g. 0300 1234567)"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  addressLine1: z.string().min(5, "Complete street address is required"),
  city: z.string().min(2, "Please select or type your city"),
  postalCode: z.string().optional(),
  notes: z.string().optional(),
  paymentMethod: z.enum(["cod", "bank_transfer"]),
});

type CheckoutFormData = z.infer<typeof checkoutFormSchema>;

const PAKISTAN_CITIES = [
  "Lahore",
  "Karachi",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
  "Peshawar",
  "Sialkot",
  "Gujranwala",
  "Quetta",
  "Hyderabad",
  "Bahawalpur",
  "Sargodha",
  "Abbottabad",
  "Other City",
];

interface PlacedOrderPopupData {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  orderDate: string;
  productSummary: string;
  totalQuantity: number;
  totalAmount: number;
  paymentMethodLabel: string;
  deliveryAddress: string;
  itemsList: Array<{ title: string; variant?: string | null; quantity: number }>;
}

export function CheckoutForm() {
  const router = useRouter();
  const { items, subtotal, discountAmount, shippingFee, totalAmount, appliedCoupon, clearCart } =
    useCart();
  const { user, profile } = useAuth();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [placedOrder, setPlacedOrder] = useState<PlacedOrderPopupData | null>(null);
  const [copiedId, setCopiedId] = useState(false);
  const [showTrackingModal, setShowTrackingModal] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: {
      fullName: profile?.full_name || "",
      phoneNumber: profile?.phone || "",
      email: user?.email || "",
      addressLine1: "",
      city: "Lahore",
      postalCode: "",
      notes: "",
      paymentMethod: "cod",
    },
  });

  const selectedPayment = watch("paymentMethod");

  const onSubmit = async (data: CheckoutFormData) => {
    if (items.length === 0) {
      setServerError("Your cart is empty. Please add items before checking out.");
      return;
    }

    setIsSubmitting(true);
    setServerError(null);

    try {
      const response = await processCheckout({
        ...data,
        couponCode: appliedCoupon?.code,
        items: items.map((it) => ({
          productId: it.productId,
          variantId: it.variantId || null,
          quantity: it.quantity,
        })),
      });

      if (response.success && response.orderNumber) {
        // Snapshot order details before clearing cart so the Thank You popup displays everything cleanly
        const totalQty = items.reduce((sum, it) => sum + it.quantity, 0);
        const productSummary =
          items.length === 1
            ? `${items[0].product.title}${items[0].variant ? ` (${items[0].variant.title})` : ""}`
            : items
                .map((it) => `${it.product.title} ×${it.quantity}`)
                .join(", ");

        // Build clean delivery address without duplicating city/Pakistan
        const addrRaw = data.addressLine1.trim();
        const addrLower = addrRaw.toLowerCase();
        const addrParts = [addrRaw];
        if (data.city && !addrLower.includes(data.city.toLowerCase())) {
          addrParts.push(data.city);
        }
        if (!addrLower.includes("pakistan")) {
          addrParts.push("Pakistan");
        }

        setPlacedOrder({
          orderNumber: response.orderNumber,
          customerName: data.fullName,
          customerPhone: data.phoneNumber,
          orderDate: new Date().toLocaleDateString("en-PK", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }),
          productSummary,
          totalQuantity: totalQty,
          totalAmount: response.totalAmount ?? totalAmount,
          paymentMethodLabel:
            data.paymentMethod === "bank_transfer"
              ? "Bank Transfer"
              : "Cash on Delivery",
          deliveryAddress: addrParts.join(", "),
          itemsList: items.map((it) => ({
            title: it.product.title,
            variant: it.variant?.title || null,
            quantity: it.quantity,
          })),
        });

        clearCart();

        // Celebratory champagne gold confetti burst
        try {
          confetti({
            particleCount: 70,
            spread: 65,
            origin: { y: 0.55 },
            colors: ["#9C7A45", "#D4B98A", "#E2CBA0", "#10B981"],
          });
        } catch {}
      } else {
        setServerError(response.error || "Failed to place order. Please try again.");
      }
    } catch (e: any) {
      setServerError(e.message || "An unexpected error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyOrderNumber = () => {
    if (!placedOrder) return;
    navigator.clipboard?.writeText(placedOrder.orderNumber);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  // Generate & download a crisp branded AL-KHUZI Order Receipt PNG
  const handleDownloadReceipt = () => {
    if (!placedOrder) return;
    const canvas = document.createElement("canvas");
    const width = 900;
    const height = 1040;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Background
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, width, height);

    // Outer Champagne Border
    ctx.strokeStyle = "#D4B98A";
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, width - 40, height - 40);

    // Top Header Banner
    const grad = ctx.createLinearGradient(0, 20, width, 200);
    grad.addColorStop(0, "#9C7A45");
    grad.addColorStop(0.5, "#876838");
    grad.addColorStop(1, "#9C7A45");
    ctx.fillStyle = grad;
    ctx.fillRect(20, 20, width - 40, 175);

    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "center";
    ctx.font = "bold 44px Georgia, serif";
    ctx.fillText("AL-KHUZI", width / 2, 95);

    ctx.fillStyle = "#E2CBA0";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText("OFFICIAL ORDER RECEIPT", width / 2, 130);

    ctx.fillStyle = "#FBF7F0";
    ctx.font = "15px sans-serif";
    ctx.fillText("Thank you for your order!", width / 2, 165);

    // Order Tracking Box
    ctx.fillStyle = "#FBF7F0";
    ctx.fillRect(60, 225, width - 120, 90);
    ctx.strokeStyle = "#EFE4D2";
    ctx.lineWidth = 2;
    ctx.strokeRect(60, 225, width - 120, 90);

    ctx.textAlign = "left";
    ctx.fillStyle = "#9C7A45";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText("ORDER TRACKING ID", 90, 258);

    ctx.fillStyle = "#242424";
    ctx.font = "bold 28px monospace";
    ctx.fillText(`#${placedOrder.orderNumber}`, 90, 296);

    ctx.textAlign = "right";
    ctx.fillStyle = "#7A7568";
    ctx.font = "14px sans-serif";
    ctx.fillText(placedOrder.orderDate, width - 90, 278);

    // Word-wrap helper
    const drawWrappedRow = (label: string, value: string, startY: number, isBoldGold = false) => {
      ctx.textAlign = "left";
      ctx.fillStyle = "#7A7568";
      ctx.font = "bold 17px sans-serif";
      ctx.fillText(label, 70, startY);

      ctx.textAlign = "right";
      ctx.fillStyle = isBoldGold ? "#9C7A45" : "#242424";
      ctx.font = isBoldGold ? "bold 24px sans-serif" : "600 17px sans-serif";

      const maxW = 470;
      const words = value.split(" ");
      let line = "";
      const lines: string[] = [];
      for (const word of words) {
        const test = line ? `${line} ${word}` : word;
        if (ctx.measureText(test).width > maxW && line) {
          lines.push(line);
          line = word;
        } else {
          line = test;
        }
      }
      if (line) lines.push(line);

      lines.forEach((l, i) => {
        ctx.fillText(l, width - 70, startY + i * 26);
      });

      const endY = startY + (lines.length - 1) * 26 + 24;
      ctx.strokeStyle = "#F3ECE0";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(70, endY);
      ctx.lineTo(width - 70, endY);
      ctx.stroke();

      return endY + 38;
    };

    let y = 370;
    y = drawWrappedRow("Customer Name", placedOrder.customerName, y);
    y = drawWrappedRow("Phone Number", placedOrder.customerPhone, y);
    y = drawWrappedRow("Product(s)", placedOrder.productSummary, y);
    y = drawWrappedRow("Total Quantity", String(placedOrder.totalQuantity), y);
    y = drawWrappedRow("Payment Method", placedOrder.paymentMethodLabel, y);
    y = drawWrappedRow("Delivery Address", placedOrder.deliveryAddress, y);
    y = drawWrappedRow(
      "Total Amount",
      `Rs. ${Math.round(placedOrder.totalAmount).toLocaleString("en-PK")}`,
      y + 6,
      true
    );

    // Status Pill
    ctx.fillStyle = "#ECFDF5";
    ctx.fillRect(60, height - 185, width - 120, 68);
    ctx.strokeStyle = "#A7F3D0";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(60, height - 185, width - 120, 68);

    ctx.textAlign = "center";
    ctx.fillStyle = "#065F46";
    ctx.font = "bold 18px sans-serif";
    ctx.fillText("Order Placed Successfully", width / 2, height - 154);
    ctx.font = "14px sans-serif";
    ctx.fillText("Thank you for shopping with AL-KHUZI!", width / 2, height - 130);

    // Footer
    ctx.fillStyle = "#7A7568";
    ctx.font = "13px sans-serif";
    ctx.fillText(
      "AL-KHUZI  •  support@al-khuzi.com  •  +92 300 8472910",
      width / 2,
      height - 60
    );

    const link = document.createElement("a");
    link.download = `AL-KHUZI-Receipt-${placedOrder.orderNumber}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  // Show Ultra-Compact Thank You & Order Tracking Popup Modal after placing order
  if (placedOrder) {
    if (showTrackingModal) {
      return (
        <OrderTrackingModal
          isOpen={true}
          onClose={() => setShowTrackingModal(false)}
          initialOrderNumber={placedOrder.orderNumber}
        />
      );
    }

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
        <div className="relative bg-white w-full max-w-md rounded-2xl overflow-hidden shadow-2xl border border-[#EFE4D2] animate-in zoom-in-95 duration-200">
          {/* Sleek Compact Header */}
          <div className="bg-gradient-to-r from-[#9C7A45] via-[#876838] to-[#9C7A45] px-4 py-3 text-center text-white">
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#E2CBA0] shrink-0" />
              <h2 className="font-serif text-lg sm:text-xl font-bold tracking-tight">
                Thank you for your order!
              </h2>
            </div>
            <p className="text-[11px] text-[#FBF7F0]/90 mt-0.5">
              Hello <strong>{placedOrder.customerName}</strong>, your order has been placed successfully.
            </p>
          </div>

          {/* Ultra-Compact Body */}
          <div className="p-3.5 sm:p-4 space-y-2.5">
            {/* Order Tracking Number Bar */}
            <div className="flex items-center justify-between bg-[#FBF7F0] border border-[#EFE4D2] rounded-xl px-3 py-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-wider font-bold text-[#9C7A45]">
                  Order Tracking:
                </span>
                <span className="font-mono text-sm font-extrabold text-[#242424]">
                  #{placedOrder.orderNumber}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyOrderNumber}
                className="px-2 py-1 rounded-md bg-white border border-[#EFE4D2] hover:border-[#9C7A45] text-[10px] font-semibold text-[#9C7A45] flex items-center gap-1 active:scale-95 transition-all"
              >
                {copiedId ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-600" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" /> Copy
                  </>
                )}
              </button>
            </div>

            {/* Compact Order Details Card */}
            <div className="rounded-xl border border-[#EFE4D2] bg-white p-3 space-y-1.5 text-[11px] sm:text-xs">
              <div className="flex items-center justify-between pb-1 border-b border-[#EFE4D2]">
                <h3 className="font-serif text-xs font-bold text-[#9C7A45] flex items-center gap-1.5">
                  <Package className="w-3.5 h-3.5 text-[#9C7A45]" />
                  Order Details
                </h3>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                  Order Placed Successfully
                </span>
              </div>

              <div className="space-y-1 text-[#242424]">
                <div className="flex justify-between gap-2">
                  <span className="text-[#7A7568] shrink-0">Product:</span>
                  <span className="font-semibold text-right line-clamp-1">
                    {placedOrder.productSummary}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-x-4 gap-y-1 pt-0.5">
                  <div className="flex justify-between">
                    <span className="text-[#7A7568]">Quantity:</span>
                    <span className="font-semibold">{placedOrder.totalQuantity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7A7568]">Total:</span>
                    <span className="font-extrabold text-[#9C7A45]">
                      Rs. {Math.round(placedOrder.totalAmount).toLocaleString("en-PK")}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between gap-2">
                  <span className="text-[#7A7568] shrink-0">Payment:</span>
                  <span className="font-semibold text-right">
                    {placedOrder.paymentMethodLabel}
                  </span>
                </div>

                <div className="flex justify-between gap-2">
                  <span className="text-[#7A7568] shrink-0">Delivery Address:</span>
                  <span className="font-medium text-right line-clamp-1 max-w-[230px]">
                    {placedOrder.deliveryAddress}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons: Download Receipt + Track Order + Shop More */}
            <div className="space-y-1.5 pt-0.5">
              <button
                type="button"
                onClick={handleDownloadReceipt}
                className="w-full py-2.5 px-4 bg-[#9C7A45] hover:bg-[#876838] text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all"
              >
                <Download className="w-3.5 h-3.5 text-[#E2CBA0]" />
                <span>Download Receipt</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setShowTrackingModal(true)}
                  className="w-full py-2 px-3 border border-[#D4B98A] bg-[#FBF7F0] hover:bg-white text-[#9C7A45] font-bold text-[11px] uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5 active:scale-95 transition-all"
                >
                  <Truck className="w-3.5 h-3.5" />
                  <span>Track Order</span>
                </button>

                <button
                  type="button"
                  onClick={() => router.push("/shop")}
                  className="w-full py-2 px-3 border border-[#EFE4D2] bg-white hover:bg-[#FBF7F0] text-[#242424] font-bold text-[11px] uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5 active:scale-95 transition-all"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-[#9C7A45]" />
                  <span>Shop More</span>
                </button>
              </div>

              <p className="text-center text-[10px] text-[#7A7568] pt-0.5">
                Thank you for shopping with AL-KHUZI!
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-20 space-y-4">
        <h2 className="font-serif text-2xl font-bold text-charcoal">
          Your Shopping Bag is empty
        </h2>
        <p className="text-sm text-muted-foreground">
          Please add items to your cart before proceeding to checkout.
        </p>
        <button
          onClick={() => router.push("/shop")}
          className="px-6 py-2.5 bg-primary text-secondary text-xs font-semibold rounded-lg"
        >
          Explore Catalog
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {serverError && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Customer & Delivery Info */}
        <div className="lg:col-span-7 space-y-8">
          {/* Customer Details */}
          <div className="bg-white rounded-2xl border border-secondary p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="font-serif text-lg font-bold text-primary flex items-center gap-2 pb-3 border-b border-secondary">
              <span className="w-6 h-6 rounded-full bg-primary text-secondary text-xs flex items-center justify-center font-sans font-bold">
                1
              </span>
              Contact Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-bold text-charcoal">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  {...register("fullName")}
                  placeholder="e.g. Tariq Al-Hashmi"
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary"
                />
                {errors.fullName && (
                  <p className="text-[11px] text-red-600">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-charcoal">
                  Mobile / WhatsApp Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  {...register("phoneNumber")}
                  placeholder="0300 1234567"
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary"
                />
                {errors.phoneNumber && (
                  <p className="text-[11px] text-red-600">
                    {errors.phoneNumber.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-charcoal">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  {...register("email")}
                  placeholder="for order tracking"
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary"
                />
                {errors.email && (
                  <p className="text-[11px] text-red-600">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="bg-white rounded-2xl border border-secondary p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="font-serif text-lg font-bold text-primary flex items-center gap-2 pb-3 border-b border-secondary">
              <span className="w-6 h-6 rounded-full bg-primary text-secondary text-xs flex items-center justify-center font-sans font-bold">
                2
              </span>
              Shipping Destination (Pakistan)
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-bold text-charcoal">
                  Complete Street Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  {...register("addressLine1")}
                  placeholder="House / Apartment #, Street #, Sector / Colony, Landmark"
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary"
                />
                {errors.addressLine1 && (
                  <p className="text-[11px] text-red-600">
                    {errors.addressLine1.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-charcoal">
                  City <span className="text-red-500">*</span>
                </label>
                <select
                  {...register("city")}
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary cursor-pointer"
                >
                  {PAKISTAN_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                {errors.city && (
                  <p className="text-[11px] text-red-600">
                    {errors.city.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-charcoal">
                  Postal Code (Optional)
                </label>
                <input
                  type="text"
                  {...register("postalCode")}
                  placeholder="e.g. 54000"
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-bold text-charcoal">
                  Delivery Notes / Landmark Instructions (Optional)
                </label>
                <textarea
                  rows={2}
                  {...register("notes")}
                  placeholder="e.g., Deliver during office hours, call before arrival"
                  className="w-full px-3.5 py-2 text-xs bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white rounded-2xl border border-secondary p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="font-serif text-lg font-bold text-primary flex items-center gap-2 pb-3 border-b border-secondary">
              <span className="w-6 h-6 rounded-full bg-primary text-secondary text-xs flex items-center justify-center font-sans font-bold">
                3
              </span>
              Payment Method
            </h2>

            <div className="space-y-3">
              {/* Option 1: Cash on Delivery */}
              <label
                className={`flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedPayment === "cod"
                    ? "border-primary bg-primary/5 ring-1 ring-primary shadow-sm"
                    : "border-secondary bg-white hover:border-accent/40"
                }`}
              >
                <input
                  type="radio"
                  value="cod"
                  {...register("paymentMethod")}
                  className="mt-1 text-primary focus:ring-primary"
                />
                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-charcoal">
                      Cash on Delivery (COD)
                    </span>
                    <span className="text-[10px] bg-secondary text-primary font-bold px-2 py-0.5 rounded">
                      Standard
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Pay securely in cash at your doorstep when the courier delivers your package.
                  </p>
                </div>
              </label>

              {/* Option 2: Bank Transfer (Meezan Islamic Bank) — temporarily commented out
              <label
                className={`flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedPayment === "bank_transfer"
                    ? "border-primary bg-primary/5 ring-1 ring-primary shadow-sm"
                    : "border-secondary bg-white hover:border-accent/40"
                }`}
              >
                <input
                  type="radio"
                  value="bank_transfer"
                  {...register("paymentMethod")}
                  className="mt-1 text-primary focus:ring-primary"
                />
                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-charcoal flex items-center gap-1.5">
                      <Building2 className="w-4 h-4 text-accent" />
                      Direct Bank Transfer (Meezan Islamic Bank)
                    </span>
                    <span className="text-[10px] bg-accent/20 text-accent-700 font-bold px-2 py-0.5 rounded">
                      Islamic Banking
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Transfer directly to our Meezan Bank corporate account and send screenshot via WhatsApp for instant processing.
                  </p>

                  {selectedPayment === "bank_transfer" && (
                    <div className="mt-3 p-3.5 rounded-lg bg-white border border-secondary text-xs space-y-1 text-charcoal/80 animate-in fade-in">
                      <p>
                        <strong>Bank Name:</strong> Meezan Bank Limited
                      </p>
                      <p>
                        <strong>Account Title:</strong> AL-KHUZI ISLAMIC ESSENTIALS
                      </p>
                      <p>
                        <strong>Account Number:</strong> 02010103984712
                      </p>
                      <p>
                        <strong>IBAN:</strong> PK44MEZN0002010103984712
                      </p>
                      <p className="text-[11px] text-accent-700 pt-1 font-medium">
                        * Please WhatsApp payment screenshot along with your order number to +92 300 8472910.
                      </p>
                    </div>
                  )}
                </div>
              </label>
              */}
            </div>
          </div>
        </div>

        {/* Right: Order Summary & Place Order Button */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-secondary p-6 sm:p-8 shadow-sm space-y-6 sticky top-24">
            <h2 className="font-serif text-lg font-bold text-primary pb-3 border-b border-secondary">
              Review Your Order ({items.length} items)
            </h2>

            {/* Items Mini List */}
            <div className="divide-y divide-secondary max-h-72 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.id} className="py-3 flex gap-3 first:pt-0">
                  <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-secondary shrink-0 border border-secondary">
                    {item.product.images?.[0]?.image_url && (
                      <Image
                        src={item.product.images[0].image_url}
                        alt={item.product.title}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-charcoal line-clamp-1">
                      {item.product.title}
                    </p>
                    {item.variant && (
                      <p className="text-[11px] text-accent-700">
                        {item.variant.title}
                      </p>
                    )}
                    <div className="flex justify-between items-center text-xs mt-1">
                      <span className="text-muted-foreground">
                        Qty: {item.quantity}
                      </span>
                      <span className="font-bold text-charcoal">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Financial Calculations */}
            <div className="space-y-2 text-xs text-charcoal/80 border-t border-secondary pt-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-charcoal">
                  {formatPrice(subtotal)}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Coupon Discount ({appliedCoupon?.code})</span>
                  <span className="font-bold">
                    -{formatPrice(discountAmount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Nationwide Express Delivery</span>
                <span>
                  {shippingFee === 0 ? (
                    <strong className="text-emerald-700 font-bold">FREE</strong>
                  ) : (
                    formatPrice(shippingFee)
                  )}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-primary pt-3 border-t border-secondary">
                <span>Total Amount to Pay</span>
                <span>{formatPrice(totalAmount)}</span>
              </div>
            </div>

            {/* Place Order CTA */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-primary text-secondary font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-primary-800 active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
            >
              {isSubmitting ? (
                "Processing Secure Order..."
              ) : (
                <>
                  <Lock className="w-4 h-4 text-accent" /> Place Order (
                  {formatPrice(totalAmount)})
                </>
              )}
            </button>

            <div className="space-y-1 text-center text-[11px] text-muted-foreground">
              <p>🛡️ By placing your order, you agree to AL-KHUZI terms.</p>
              <p>No upfront card charges. 100% Guaranteed Sunnah products.</p>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}

