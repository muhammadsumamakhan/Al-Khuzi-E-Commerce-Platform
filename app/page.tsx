import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/home/hero-section";
import { CategoryGrid } from "@/components/home/category-grid";
import { FeaturedProductsShowcase } from "@/components/home/featured-products-showcase";
import { FeaturesSection } from "@/components/home/features-section";
import { OrderTrackingStrip } from "@/components/home/order-tracking-strip";
import { CommerceTabsSection } from "@/components/home/commerce-tabs-section";
import { PromoBanner } from "@/components/home/promo-banner";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import {
  getCategories,
  getProducts,
  getStoreSettings,
} from "@/lib/data/store-data";

export const revalidate = 60; // ISR cache 60s

export default async function HomePage() {
  const [categories, allProducts, settings] = await Promise.all([
    getCategories(),
    getProducts({ limit: 40 }),
    getStoreSettings(),
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      {/* 1. Top Announcement Bar matching Reference */}
      <AnnouncementBar
        text="Free Delivery Across Pakistan on Orders Above Rs. 3000"
        phone={settings.contact_phone}
      />

      {/* 2. Main Header matching Reference (Dome Emblem, Pill Nav, Search Pill, Account/Wishlist/Cart) */}
      <Header />

      <main className="flex-1">
        {/* 3. Hero Section matching Reference (Elevate Your Everyday Sunnah, CTAs, 3 Trust Badges, 1/4 Pagination) */}
        <HeroSection />

        {/* 4. Shop by Categories matching Reference (― Shop by Categories ― with 3 Horizontal Cards) */}
        <CategoryGrid categories={categories} />

        {/* 5. Featured Products matching Reference (Tabs + 5 Products with Rs. Price & Add to Cart + 1 Vertical Feature Card) */}
        <FeaturedProductsShowcase allProducts={allProducts} />

        {/* 6. Trust Guarantee Strip matching Reference (Deep Emerald Bar with 4 Gold Outlined Icons) */}
        <FeaturesSection />

        {/* 7. Live Courier Order Tracking Section */}
        <div id="track-order">
          <OrderTrackingStrip />
        </div>

        {/* 8. Additional Best Sellers & Complete Catalog Filter */}
        <CommerceTabsSection allProducts={allProducts} />

        {/* 9. Promotional Free Delivery Banner */}
        <PromoBanner />

        {/* 10. Verified Patron Testimonials */}
        <TestimonialsSection />
      </main>

      {/* 11. Footer */}
      <Footer />
    </div>
  );
}
