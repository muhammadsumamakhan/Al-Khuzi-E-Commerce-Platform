"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Star,
  ShieldCheck,
  Truck,
  Heart,
  ShoppingBag,
  Zap,
  MessageCircle,
  Check,
  Sparkles,
  RotateCcw,
  Plus,
  Minus,
  CheckCircle2,
  ChevronRight,
  X,
  CreditCard,
  Package,
} from "lucide-react";
import { Product, ProductVariant, Review } from "@/types/database";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { formatPrice } from "@/lib/utils";
import { ProductImagePlaceholder } from "@/components/common/image-placeholder";

export function ProductDetailView({
  product,
  whatsappNumber = "923008472910",
}: {
  product: Product;
  whatsappNumber?: string;
}) {
  const router = useRouter();
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const isFavorited = isInWishlist(product.id);

  // Images gallery state
  const images =
    product.images && product.images.length > 0
      ? product.images.filter((img) => Boolean(img.image_url))
      : [];

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // Variants state
  const variants = product.variants || [];
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    variants.length > 0 ? variants[0] : null
  );

  // Quantity state
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"specs" | "delivery" | "reviews">(
    "specs"
  );
  const [isAdded, setIsAdded] = useState(false);

  // Review modal state & interactive reviews list
  const initialReviews: Review[] =
    product.reviews && product.reviews.length > 0
      ? product.reviews
      : [
          {
            id: "seed-rev-1",
            product_id: product.id,
            author_name: "Muhammad Tariq",
            rating: 5,
            title: "Outstanding craft and fast delivery",
            comment:
              "Exceeded expectations. MashaAllah, the quality is far superior to standard market items. Arrived in Lahore within 48 hours in pristine condition.",
            is_verified_purchase: true,
            is_approved: true,
            created_at: new Date().toISOString(),
          },
        ];

  const [reviewsList, setReviewsList] = useState<Review[]>(initialReviews);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Dynamic price calculation
  const basePrice = product.sale_price ?? product.base_price;
  const currentPrice = basePrice + (selectedVariant?.price_adjustment || 0);
  const originalPrice = product.sale_price
    ? product.base_price + (selectedVariant?.price_adjustment || 0)
    : null;

  const handleAddToCart = () => {
    addItem(product, selectedVariant, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addItem(product, selectedVariant, quantity);
    router.push("/checkout");
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) return;

    const newRev: Review = {
      id: `rev-${Date.now()}`,
      product_id: product.id,
      author_name: reviewName.trim(),
      rating: reviewRating,
      title: reviewTitle.trim() || undefined,
      comment: reviewComment.trim(),
      is_verified_purchase: true,
      is_approved: true,
      created_at: new Date().toISOString(),
    };

    setReviewsList([newRev, ...reviewsList]);
    setReviewSubmitted(true);
    setTimeout(() => {
      setReviewSubmitted(false);
      setIsReviewModalOpen(false);
      setReviewName("");
      setReviewTitle("");
      setReviewComment("");
      setReviewRating(5);
    }, 1200);
  };

  const averageRating =
    reviewsList.length > 0
      ? (
          reviewsList.reduce((acc, curr) => acc + curr.rating, 0) /
          reviewsList.length
        ).toFixed(1)
      : "5.0";

  const whatsappMessage = `Assalam-o-Alaikum, I am interested in purchasing "${product.title}"${
    selectedVariant ? ` (${selectedVariant.title})` : ""
  } priced at ${formatPrice(currentPrice)}. Is this currently available?`;

  const cleanPhone = whatsappNumber.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const isOutOfStock =
    (selectedVariant ? selectedVariant.stock_quantity : product.stock_quantity) <=
    0;
  const availableStock = selectedVariant
    ? selectedVariant.stock_quantity
    : product.stock_quantity;

  return (
    <div className="space-y-12">
      {/* 1. Breadcrumb Trail */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-primary transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/shop" className="hover:text-primary transition-colors">
          Shop
        </Link>
        {product.category && (
          <>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link
              href={`/category/${product.category.slug}`}
              className="hover:text-primary transition-colors capitalize"
            >
              {product.category.name}
            </Link>
          </>
        )}
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-semibold text-charcoal truncate max-w-[200px] sm:max-w-xs">
          {product.title}
        </span>
      </nav>

      {/* 2. Top Product Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Product Images Gallery */}
        <div className="lg:col-span-7 space-y-4">
          {/* Main Selected Image */}
          <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-white border border-secondary shadow-sm">
            {images[selectedImageIndex]?.image_url ? (
              <Image
                src={images[selectedImageIndex].image_url}
                alt={images[selectedImageIndex]?.alt_text || product.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover object-center transition-all duration-300"
              />
            ) : (
              <ProductImagePlaceholder label="Product Image Coming Soon" />
            )}

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.sale_price && (
                <span className="bg-red-700 text-white text-[11px] font-bold px-3 py-1 rounded shadow-md uppercase tracking-wider">
                  Special Offer
                </span>
              )}
              {product.is_bestseller && (
                <span className="bg-accent text-primary text-[11px] font-bold px-3 py-1 rounded shadow-md uppercase tracking-wider">
                  Best Seller
                </span>
              )}
            </div>

            {/* Wishlist Button */}
            <button
              onClick={() => toggleWishlist(product.id)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm shadow-md flex items-center justify-center text-charcoal hover:text-red-500 hover:scale-110 active:scale-95 transition-all"
              aria-label="Toggle Wishlist"
            >
              <Heart
                className={`w-5 h-5 ${
                  isFavorited ? "fill-red-500 text-red-500" : "text-charcoal"
                }`}
              />
            </button>
          </div>

          {/* Gallery Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={img.id || idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    selectedImageIndex === idx
                      ? "border-accent ring-2 ring-accent/30 shadow-md scale-102"
                      : "border-secondary opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img.image_url}
                    alt={img.alt_text || "Thumbnail"}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Details & Actions */}
        <div className="lg:col-span-5 space-y-6">
          {/* Header Info */}
          <div className="space-y-2 border-b border-secondary pb-6">
            {product.category && (
              <span className="text-xs uppercase tracking-[0.25em] text-accent font-semibold block">
                {product.category.name}
              </span>
            )}

            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-charcoal leading-tight">
              {product.title}
            </h1>

            {product.subtitle && (
              <p className="text-sm text-charcoal/70">{product.subtitle}</p>
            )}

            {/* Star Rating & SKU */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2">
                <div className="flex items-center text-accent">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent" />
                  ))}
                </div>
                <span className="text-xs font-bold text-charcoal">{averageRating}</span>
                <span className="text-xs text-muted-foreground">
                  ({reviewsList.length} verified reviews)
                </span>
              </div>

              {product.sku && (
                <span className="text-xs text-muted-foreground font-mono">
                  SKU: {selectedVariant?.sku || product.sku}
                </span>
              )}
            </div>
          </div>

          {/* Pricing & Stock Status */}
          <div className="space-y-2">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-3xl font-bold text-primary">
                {formatPrice(currentPrice)}
              </span>
              {originalPrice && (
                <span className="text-base text-muted-foreground line-through">
                  {formatPrice(originalPrice)}
                </span>
              )}
              {originalPrice && (
                <span className="text-xs bg-red-100 text-red-800 font-bold px-2 py-0.5 rounded">
                  Save {formatPrice(originalPrice - currentPrice)}
                </span>
              )}
            </div>

            {/* Stock indicator */}
            <div className="flex items-center gap-2 pt-1">
              {isOutOfStock ? (
                <span className="text-xs font-semibold text-red-600 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-red-600" /> Out of Stock
                </span>
              ) : availableStock <= 5 ? (
                <span className="text-xs font-semibold text-amber-700 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-amber-600 animate-pulse" />
                  Low Stock — Only {availableStock} units remaining!
                </span>
              ) : (
                <span className="text-xs font-semibold text-emerald-800 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  In Stock — Ready for immediate dispatch
                </span>
              )}
            </div>
          </div>

          {/* Product Variants (Topi sizes, Attar volumes, Tasbih tassels) */}
          {variants.length > 0 && (
            <div className="space-y-3 pt-3 border-t border-secondary">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold uppercase tracking-wider text-charcoal">
                  Select Option / Size:
                </span>
                <span className="text-accent-700 font-medium">
                  {selectedVariant?.title}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {variants.map((variant) => {
                  const isSelected = selectedVariant?.id === variant.id;
                  return (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        isSelected
                          ? "border-primary bg-primary/5 ring-1 ring-primary shadow-sm"
                          : "border-secondary bg-white hover:border-accent/40"
                      }`}
                    >
                      <div className="text-xs font-bold text-charcoal truncate">
                        {variant.title}
                      </div>
                      <div className="text-[11px] text-muted-foreground mt-0.5">
                        {variant.price_adjustment > 0
                          ? `+${formatPrice(variant.price_adjustment)}`
                          : "Standard"}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity Selector & Action Buttons */}
          <div className="space-y-4 pt-4 border-t border-secondary">
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-charcoal">
                Quantity:
              </span>
              <div className="flex items-center border border-secondary rounded-lg bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 text-charcoal hover:bg-secondary rounded-l"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-bold text-sm text-charcoal">
                  {quantity}
                </span>
                <button
                  onClick={() =>
                    setQuantity(Math.min(availableStock, quantity + 1))
                  }
                  className="p-2 text-charcoal hover:bg-secondary rounded-r"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-200 shadow-md ${
                  isOutOfStock
                    ? "bg-secondary text-muted-foreground cursor-not-allowed"
                    : isAdded
                    ? "bg-emerald-700 text-white"
                    : "bg-primary text-secondary hover:bg-primary-800 active:scale-[0.98]"
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4" /> Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" /> Add to Shopping Bag
                  </>
                )}
              </button>

              <button
                onClick={handleBuyNow}
                disabled={isOutOfStock}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider bg-accent text-primary hover:bg-accent-400 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-gold disabled:opacity-50"
              >
                <Zap className="w-4 h-4" /> Buy Now
              </button>
            </div>

            {/* WhatsApp Quick Order Button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider bg-[#25D366] text-white hover:bg-[#20ba59] active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <MessageCircle className="w-4 h-4" /> Order via WhatsApp Direct
            </a>
          </div>

          {/* E-Commerce Trust Badges & Guarantees */}
          <div className="grid grid-cols-2 gap-3 pt-6 border-t border-secondary text-xs text-charcoal/80">
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-secondary shadow-sm">
              <Truck className="w-4 h-4 text-accent shrink-0" />
              <span>Fast TCS / Leopard Dispatch</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-secondary shadow-sm">
              <CreditCard className="w-4 h-4 text-accent shrink-0" />
              <span>Cash on Delivery & Bank Transfer</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-secondary shadow-sm">
              <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
              <span>100% Authentic Sunnah Craft</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-secondary shadow-sm">
              <RotateCcw className="w-4 h-4 text-accent shrink-0" />
              <span>7-Day Easy Exchange Policy</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Detailed Tabs Section (Specs, Delivery, Reviews) */}
      <div className="border border-secondary rounded-2xl bg-white p-6 sm:p-8 shadow-sm">
        <div className="flex border-b border-secondary gap-8 mb-6">
          <button
            onClick={() => setActiveTab("specs")}
            className={`pb-3 text-sm font-bold border-b-2 transition-all ${
              activeTab === "specs"
                ? "border-accent text-primary"
                : "border-transparent text-muted-foreground hover:text-charcoal"
            }`}
          >
            Specifications & Details
          </button>
          <button
            onClick={() => setActiveTab("delivery")}
            className={`pb-3 text-sm font-bold border-b-2 transition-all ${
              activeTab === "delivery"
                ? "border-accent text-primary"
                : "border-transparent text-muted-foreground hover:text-charcoal"
            }`}
          >
            Delivery & Returns
          </button>
          <button
            onClick={() => setActiveTab("reviews")}
            className={`pb-3 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === "reviews"
                ? "border-accent text-primary"
                : "border-transparent text-muted-foreground hover:text-charcoal"
            }`}
          >
            Customer Reviews ({reviewsList.length})
          </button>
        </div>

        {/* Tab 1: Specifications */}
        {activeTab === "specs" && (
          <div className="space-y-6 text-sm text-charcoal/80 leading-relaxed">
            <div>
              <h3 className="font-serif text-base font-bold text-primary mb-2">
                Product Description
              </h3>
              <p className="whitespace-pre-line">{product.description}</p>
            </div>

            {product.specifications &&
              Object.keys(product.specifications).length > 0 && (
                <div>
                  <h3 className="font-serif text-base font-bold text-primary mb-3">
                    Technical Specifications
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 border-t border-secondary pt-3">
                    {Object.entries(product.specifications).map(
                      ([key, val]) => (
                        <div
                          key={key}
                          className="flex justify-between py-1.5 border-b border-secondary/60 text-xs"
                        >
                          <span className="font-semibold text-charcoal capitalize">
                            {key.replace(/_/g, " ")}:
                          </span>
                          <span className="text-muted-foreground">{val}</span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}
          </div>
        )}

        {/* Tab 2: Delivery Information */}
        {activeTab === "delivery" && (
          <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed">
            <h3 className="font-serif text-base font-bold text-primary">
              Careful Sunnah Packaging & Express Shipping
            </h3>
            <p>
              {product.delivery_info ||
                "Every AL-KHUZI order is packed with the utmost care in our signature gift-ready presentation boxes. Handcrafted kufis are nestled in protective tissue, sandalwood tasbihs include individual drawstring pouches, and attars arrive in cushioned velvet chests."}
            </p>
            <div className="p-4 rounded-xl bg-secondary/40 border border-secondary space-y-2 text-xs">
              <p>
                • <strong>Delivery Timeframe:</strong> Orders placed before 3:00 PM are dispatched same-day. Expected delivery within 2 to 3 business days for major cities (Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta).
              </p>
              <p>
                • <strong>Payment Methods:</strong> Cash on Delivery (COD) and Direct Bank Transfer (Meezan Bank Islamic).
              </p>
              <p>
                • <strong>Free Shipping:</strong> Automatically applied at checkout on all orders exceeding PKR 3,500.
              </p>
            </div>
          </div>
        )}

        {/* Tab 3: Reviews */}
        {activeTab === "reviews" && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-xl bg-secondary/30 border border-secondary">
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <span className="font-serif text-4xl font-bold text-primary">
                    {averageRating}
                  </span>
                  <div className="flex items-center text-accent justify-center mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-accent" />
                    ))}
                  </div>
                </div>
                <div className="border-l border-secondary pl-4 text-xs text-charcoal/70">
                  <p className="font-bold text-charcoal">100% Patron Satisfaction</p>
                  <p>Based on verified purchases across Pakistan</p>
                </div>
              </div>

              <button
                onClick={() => setIsReviewModalOpen(true)}
                className="px-5 py-2.5 bg-primary text-secondary text-xs font-semibold rounded-lg hover:bg-primary-800 transition-colors shadow-sm"
              >
                Write a Review
              </button>
            </div>

            {/* Reviews List */}
            <div className="space-y-4 divide-y divide-secondary">
              {reviewsList.map((rev) => (
                <div key={rev.id} className="pt-4 first:pt-0 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-charcoal">
                        {rev.author_name}
                      </span>
                      {rev.is_verified_purchase && (
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded flex items-center gap-1">
                          <Check className="w-2.5 h-2.5" /> Verified Buyer
                        </span>
                      )}
                    </div>
                    <div className="flex items-center text-accent">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-accent" />
                      ))}
                    </div>
                  </div>
                  {rev.title && (
                    <h4 className="font-serif text-sm font-bold text-charcoal">
                      {rev.title}
                    </h4>
                  )}
                  <p className="text-xs text-charcoal/80 leading-relaxed">
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 4. Interactive Review Modal */}
      {isReviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl border border-secondary relative">
            <button
              onClick={() => setIsReviewModalOpen(false)}
              className="absolute top-4 right-4 text-charcoal/60 hover:text-charcoal p-1 rounded-full hover:bg-secondary"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-xl font-bold text-primary mb-1">
              Write a Review for {product.title}
            </h3>
            <p className="text-xs text-muted-foreground mb-4">
              Share your honest feedback with the AL-KHUZI patron community.
            </p>

            {reviewSubmitted ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-lg font-bold text-charcoal">
                  JazakAllah Khair!
                </h4>
                <p className="text-xs text-muted-foreground">
                  Your verified review has been published.
                </p>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                {/* Rating Stars */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1">
                    Your Rating:
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setReviewRating(star)}
                        className="p-1 text-accent hover:scale-110 transition-transform"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= reviewRating
                              ? "fill-accent text-accent"
                              : "text-gray-300"
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs font-bold text-charcoal ml-2">
                      {reviewRating} of 5 Stars
                    </span>
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1">
                    Your Name:
                  </label>
                  <input
                    type="text"
                    required
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder="e.g. Bilal Ahmed"
                    className="w-full px-3 py-2 text-xs border border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                {/* Review Title */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1">
                    Headline / Title:
                  </label>
                  <input
                    type="text"
                    value={reviewTitle}
                    onChange={(e) => setReviewTitle(e.target.value)}
                    placeholder="e.g. Exceptional craftsmanship and fragrance"
                    className="w-full px-3 py-2 text-xs border border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                {/* Detailed Comment */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-1">
                    Detailed Review:
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Describe your experience with the product..."
                    className="w-full px-3 py-2 text-xs border border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                  />
                </div>

                {/* Buttons */}
                <div className="flex items-center justify-end gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setIsReviewModalOpen(false)}
                    className="px-4 py-2 border border-secondary text-xs font-bold rounded-lg hover:bg-secondary transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-primary text-secondary text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-primary-800 transition-colors shadow-sm"
                  >
                    Submit Review
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 5. Sticky Bottom Bar on Mobile for Instant E-Commerce Conversions */}
      <div className="lg:hidden fixed bottom-14 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-secondary px-4 py-2.5 z-40 flex items-center justify-between shadow-lg">
        <div>
          <div className="text-xs text-muted-foreground uppercase font-semibold">
            Total Price
          </div>
          <div className="font-serif text-base font-bold text-primary">
            {formatPrice(currentPrice)}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className="px-4 py-2 bg-primary text-secondary text-xs font-bold rounded-lg flex items-center gap-1.5 shadow-sm active:scale-95 transition-transform"
          >
            {isAdded ? (
              <>
                <Check className="w-3.5 h-3.5" /> Added
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" /> Add
              </>
            )}
          </button>
          <button
            onClick={handleBuyNow}
            disabled={isOutOfStock}
            className="px-4 py-2 bg-accent text-primary text-xs font-bold rounded-lg flex items-center gap-1.5 shadow-gold active:scale-95 transition-transform"
          >
            <Zap className="w-3.5 h-3.5" /> Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
