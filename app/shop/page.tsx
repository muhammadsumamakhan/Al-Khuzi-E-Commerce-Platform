import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { ShopContent } from "./shop-content";
import {
  getCategories,
  getProducts,
  getStoreSettings,
} from "@/lib/data/store-data";

export const metadata: Metadata = {
  title: "Shop All Islamic Essentials | AL-KHUZI",
  description:
    "Explore our complete range of hand-stitched Omani kufis, aged sandalwood tasbihs, and pure Cambodian oudh attar oils.",
};

export default async function ShopPage() {
  const [categories, products, settings] = await Promise.all([
    getCategories(),
    getProducts(),
    getStoreSettings(),
  ]);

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
        <Suspense
          fallback={
            <div className="max-w-7xl mx-auto p-12 text-center text-sm text-muted-foreground">
              Loading collection...
            </div>
          }
        >
          <ShopContent initialProducts={products} categories={categories} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

