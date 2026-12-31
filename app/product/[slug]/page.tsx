import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { ProductDetailView } from "@/components/products/product-detail-view";
import { ProductCard } from "@/components/products/product-card";
import {
  getProductBySlug,
  getProducts,
  getStoreSettings,
} from "@/lib/data/store-data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | AL-KHUZI",
    };
  }

  const primaryImage =
    product.images?.[0]?.image_url ||
    "/images/hero-banner.jpg";

  return {
    title: `${product.title} | AL-KHUZI`,
    description:
      product.subtitle ||
      product.description?.substring(0, 160) ||
      `Buy handcrafted ${product.title} at AL-KHUZI. Cash on Delivery across Pakistan.`,
    openGraph: {
      title: `${product.title} | AL-KHUZI Luxury Islamic Essentials`,
      description: product.subtitle || undefined,
      images: [{ url: primaryImage }],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const [relatedProducts, settings] = await Promise.all([
    getProducts({ categorySlug: product.category?.slug, limit: 4 }),
    getStoreSettings(),
  ]);

  // Filter out current product from related list
  const filteredRelated = relatedProducts.filter((p) => p.id !== product.id);

  // Structured Data (JSON-LD) for Search Engines
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    image: product.images?.map((img) => img.image_url) || [],
    description: product.description,
    sku: product.sku,
    offers: {
      "@type": "Offer",
      priceCurrency: "PKR",
      price: product.sale_price ?? product.base_price,
      availability:
        product.stock_quantity > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: "AL-KHUZI",
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: product.reviews?.length || "1",
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {settings.announcement_enabled && (
        <AnnouncementBar
          text={settings.announcement_text}
          phone={settings.contact_phone}
        />
      )}

      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 w-full">
        {/* Main Product View */}
        <ProductDetailView
          product={product}
          whatsappNumber={settings.whatsapp_number}
        />

        {/* Related Essentials Section */}
        {filteredRelated.length > 0 && (
          <section className="mt-20 pt-12 border-t border-secondary space-y-8">
            <div className="space-y-1">
              <span className="text-xs uppercase tracking-[0.25em] text-accent font-semibold">
                Complete Your Set
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary">
                Related Islamic Essentials
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {filteredRelated.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

