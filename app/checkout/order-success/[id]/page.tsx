import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { OrderSuccessContent } from "./order-success-content";
import { getOrderById, getStoreSettings } from "@/lib/data/store-data";
import { createAdminClient } from "@/lib/supabase/admin";
import { Order } from "@/types/database";

interface Props {
  params: Promise<{ id: string }>;
}

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Order Tracking & Confirmation | AL-KHUZI",
  description: "Track your order with AL-KHUZI Islamic Essentials.",
};

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function fetchOrderForTracking(idOrNumber: string): Promise<Order | null> {
  const clean = decodeURIComponent(idOrNumber).replace(/^#/, "").trim();
  const adminClient = createAdminClient();

  if (adminClient) {
    const query = adminClient
      .from("orders")
      .select(`*, items:order_items(*)`);

    const { data, error } = UUID_REGEX.test(clean)
      ? await query.eq("id", clean).maybeSingle()
      : await query.ilike("order_number", clean).maybeSingle();

    if (!error && data) return data as Order;
  }

  return getOrderById(clean);
}

export default async function OrderSuccessPage({ params }: Props) {
  const { id } = await params;
  const [order, settings] = await Promise.all([
    fetchOrderForTracking(id),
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
