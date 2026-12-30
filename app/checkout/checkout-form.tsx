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
} from "lucide-react";
import { useCart } from "@/context/cart-context";
import { useAuth } from "@/context/auth-context";
import { formatPrice } from "@/lib/utils";
import { processCheckout } from "@/app/actions/checkout";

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

export function CheckoutForm() {
  const router = useRouter();
  const { items, subtotal, discountAmount, shippingFee, totalAmount, appliedCoupon, clearCart } =
    useCart();
  const { user, profile } = useAuth();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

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
        clearCart();
        router.push(`/checkout/order-success/${response.orderNumber}`);
      } else {
        setServerError(response.error || "Failed to place order. Please try again.");
      }
    } catch (e: any) {
      setServerError(e.message || "An unexpected error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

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

