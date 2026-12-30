import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { OrderSuccessContent } from "./order-success-content";
import { getOrderById, getStoreSettings } from "@/lib/data/store-data";

interface Props {
  params: Promise<{ id: string }>;
}

export const metadata: Metadata = {
  title: "Order Confirmation | AL-KHUZI",
  description: "Thank you for your order with AL-KHUZI Islamic Essentials.",
};

export default async function OrderSuccessPage({ params }: Props) {
  const { id } = await params;
  const [order, settings] = await Promise.all([
    getOrderById(id),
    getStoreSettings(),
  ]);

  if (!order) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Header />
      <main className="flex-1">
        <OrderSuccessContent
          order={order}
          whatsappNumber={settings.whatsapp_number}
        />
      </main>
      <Footer />
    </div>
  );
}

