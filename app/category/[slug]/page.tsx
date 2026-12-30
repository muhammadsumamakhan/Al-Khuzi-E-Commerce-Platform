import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { ShopContent } from "@/app/shop/shop-content";
import {
  getCategories,
  getProducts,
  getStoreSettings,
} from "@/lib/data/store-data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const categories = await getCategories();
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    return {
      title: "Category Not Found | AL-KHUZI",
    };
  }

  return {
    title: `${category.name} | AL-KHUZI`,
    description:
      category.description ||
      `Explore premium handcrafted ${category.name} at AL-KHUZI. Elevate your everyday Sunnah.`,
    openGraph: {
      title: `${category.name} - AL-KHUZI Islamic Essentials`,
      description: category.description || undefined,
      images: category.image_url ? [{ url: category.image_url }] : [],
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const [categories, products, settings] = await Promise.all([
    getCategories(),
    getProducts({ categorySlug: slug }),
    getStoreSettings(),
  ]);

  const currentCategory = categories.find((c) => c.slug === slug);
  if (!currentCategory) {
    notFound();
  }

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
              Loading category...
            </div>
          }
        >
          <ShopContent
            initialProducts={products}
            categories={categories}
            initialCategorySlug={slug}
          />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

