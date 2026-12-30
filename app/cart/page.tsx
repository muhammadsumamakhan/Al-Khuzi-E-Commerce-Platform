import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { CartPageContent } from "./cart-page-content";
import { getStoreSettings } from "@/lib/data/store-data";

export const metadata: Metadata = {
  title: "Shopping Bag | AL-KHUZI",
  description: "Review and manage your AL-KHUZI Islamic essentials before checkout.",
};

export default async function CartPage() {
  const settings = await getStoreSettings();

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      {settings.announcement_enabled && (
        <AnnouncementBar
          text={settings.announcement_text}
          phone={settings.contact_phone}
        />
      )}
      <Header />
      <main className="flex-1">
        <CartPageContent />
      </main>
      <Footer />
    </div>
  );
}

