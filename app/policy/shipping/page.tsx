import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Shipping & Nationwide Delivery | AL-KHUZI",
  description: "Learn about AL-KHUZI nationwide courier delivery rates and timelines across Pakistan.",
};

export default function ShippingPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Header />
      <main className="flex-1 max-w-4xl mx-auto px-4 py-14 w-full space-y-8">
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-[0.25em] text-accent font-semibold">
            Nationwide Logistics
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary">
            Shipping & Delivery Policy
          </h1>
        </div>

        <div className="bg-white rounded-2xl border border-secondary p-8 shadow-sm space-y-6 text-sm text-charcoal/80 leading-relaxed">
          <h3 className="font-serif text-base font-bold text-primary">Delivery Timelines</h3>
          <p className="text-xs">
            All orders confirmed before 3:00 PM (Monday through Saturday) are dispatched the same day. Deliveries are fulfilled via premier courier partners (TCS, Leopard Courier, and Call Courier).
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs">
            <li><strong>Lahore & Rawalpindi / Islamabad:</strong> 1-2 business days.</li>
            <li><strong>Karachi & Other Major Cities:</strong> 2-3 business days.</li>
            <li><strong>Rural & Secondary Tehsils:</strong> 3-4 business days.</li>
          </ul>

          <h3 className="font-serif text-base font-bold text-primary">Delivery Charges & Free Shipping</h3>
          <p className="text-xs">
            A flat standard delivery fee of <strong>PKR 250</strong> applies to standard shipments. All orders exceeding <strong>PKR 3,500</strong> automatically qualify for <strong>FREE Express Delivery</strong>.
          </p>

          <h3 className="font-serif text-base font-bold text-primary">Tracking Your Shipment</h3>
          <p className="text-xs">
            Upon courier booking, an SMS and email notification containing your live tracking consignment number will be sent. You can also view tracking numbers directly in your AL-KHUZI account portal.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}

