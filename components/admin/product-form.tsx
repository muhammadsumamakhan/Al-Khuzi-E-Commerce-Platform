"use client";

import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Save,
  Plus,
  Trash2,
  ArrowLeft,
  Layers,
  Image as ImageIcon,
  UploadCloud,
  Star,
  Loader2,
  AlertCircle,
  Link2,
} from "lucide-react";
import Link from "next/link";
import {
  Product,
  Category,
  ProductVariant,
  ProductImage,
} from "@/types/database";
import { saveProduct } from "@/lib/data/store-data";
import { uploadStoreImage, deleteStoreImage } from "@/lib/supabase/storage";

export function ProductForm({
  initialProduct,
  categories,
}: {
  initialProduct?: Product | null;
  categories: Category[];
}) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const [title, setTitle] = useState(initialProduct?.title || "");
  const [slug, setSlug] = useState(initialProduct?.slug || "");
  const [subtitle, setSubtitle] = useState(initialProduct?.subtitle || "");
  const [description, setDescription] = useState(
    initialProduct?.description || ""
  );
  const [categoryId, setCategoryId] = useState(
    initialProduct?.category_id || (categories[0]?.id ?? "")
  );
  const [basePrice, setBasePrice] = useState(initialProduct?.base_price || 2999);
  const [salePrice, setSalePrice] = useState<number | string>(
    initialProduct?.sale_price ?? ""
  );
  const [sku, setSku] = useState(
    initialProduct?.sku || "AK-" + Math.floor(1000 + Math.random() * 9000)
  );
  const [stockQuantity, setStockQuantity] = useState(
    initialProduct?.stock_quantity ?? 25
  );
  const [lowStockThreshold, setLowStockThreshold] = useState(
    initialProduct?.low_stock_threshold ?? 5
  );
  const [isFeatured, setIsFeatured] = useState(
    initialProduct?.is_featured ?? false
  );
  const [isBestseller, setIsBestseller] = useState(
    initialProduct?.is_bestseller ?? false
  );
  const [isPublished, setIsPublished] = useState(
    initialProduct?.is_published ?? true
  );
  const [deliveryInfo, setDeliveryInfo] = useState(
    initialProduct?.delivery_info ||
      "Express 2-3 business days delivery across Pakistan. Cash on Delivery available."
  );

  // Multiple product images state (empty by default — no dummy images)
  const [images, setImages] = useState<ProductImage[]>(
    initialProduct?.images?.filter((img) => Boolean(img.image_url)) || []
  );
  const [manualImageUrl, setManualImageUrl] = useState("");

  // Variants list
  const [variants, setVariants] = useState<ProductVariant[]>(
    initialProduct?.variants || [
      {
        id: "var-1",
        product_id: initialProduct?.id || "",
        title: "Standard Edition",
        variant_type: "size",
        variant_value: "Standard",
        sku: "AK-VAR-" + Math.floor(1000 + Math.random() * 9000),
        price_adjustment: 0,
        stock_quantity: 15,
        is_active: true,
      },
    ]
  );

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!initialProduct) {
      setSlug(
        val
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)+/g, "")
      );
    }
  };

  // Upload multiple files directly to Supabase Storage
  const handleFileUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadError(null);
    setIsUploading(true);

    const newImages: ProductImage[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const { url, error } = await uploadStoreImage(file, "products");
      if (error) {
        setUploadError(error);
        break;
      }
      if (url) {
        newImages.push({
          id: `img-${Date.now()}-${i}`,
          product_id: initialProduct?.id || "",
          image_url: url,
          alt_text: title || file.name,
          sort_order: images.length + newImages.length + 1,
          is_primary: images.length === 0 && newImages.length === 0,
        });
      }
    }

    if (newImages.length > 0) {
      setImages((prev) => [...prev, ...newImages]);
    }
    setIsUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleAddManualUrl = () => {
    const trimmed = manualImageUrl.trim();
    if (!trimmed) return;
    setImages((prev) => [
      ...prev,
      {
        id: `img-${Date.now()}`,
        product_id: initialProduct?.id || "",
        image_url: trimmed,
        alt_text: title || "Product image",
        sort_order: prev.length + 1,
        is_primary: prev.length === 0,
      },
    ]);
    setManualImageUrl("");
    setUploadError(null);
  };

  const handleSetPrimary = (id: string) => {
    setImages((prev) =>
      prev.map((img) => ({
        ...img,
        is_primary: img.id === id,
      }))
    );
  };

  const handleRemoveImage = async (img: ProductImage) => {
    await deleteStoreImage(img.image_url);
    setImages((prev) => {
      const remaining = prev.filter((item) => item.id !== img.id);
      if (
        remaining.length > 0 &&
        !remaining.some((item) => item.is_primary)
      ) {
        remaining[0] = { ...remaining[0], is_primary: true };
      }
      return remaining;
    });
  };

  const addVariant = () => {
    const newVar: ProductVariant = {
      id: "var-" + Date.now(),
      product_id: initialProduct?.id || "",
      title: "New Size / Option",
      variant_type: "size",
      variant_value: "Large",
      sku: "AK-VAR-" + Math.floor(10 + Math.random() * 90),
      price_adjustment: 0,
      stock_quantity: 10,
      is_active: true,
    };
    setVariants([...variants, newVar]);
  };

  const removeVariant = (id: string) => {
    setVariants(variants.filter((v) => v.id !== id));
  };

  const updateVariant = (id: string, field: string, val: any) => {
    setVariants(
      variants.map((v) => (v.id === id ? { ...v, [field]: val } : v))
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setIsSubmitting(true);

    try {
      const selectedCat = categories.find((c) => c.id === categoryId);

      const payload: Partial<Product> = {
        id: initialProduct?.id,
        title,
        slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        subtitle,
        description,
        delivery_info: deliveryInfo,
        category_id: categoryId || null,
        category: selectedCat,
        base_price: Number(basePrice),
        sale_price:
          salePrice !== "" && salePrice !== null ? Number(salePrice) : null,
        sku,
        stock_quantity: Number(stockQuantity),
        low_stock_threshold: Number(lowStockThreshold),
        is_featured: isFeatured,
        is_bestseller: isBestseller,
        is_published: isPublished,
        images,
        variants,
      };

      await saveProduct(payload);
      router.push("/admin/products");
      router.refresh();
    } catch (err: any) {
      setFormError(err?.message || "Failed to save product.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Top action header */}
      <div className="flex items-center justify-between pb-4 border-b border-secondary">
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Products
        </Link>

        <button
          type="submit"
          disabled={isSubmitting || isUploading}
          className="px-6 py-2.5 bg-primary text-white font-bold text-xs uppercase tracking-wider rounded-lg hover:bg-primary-800 transition-colors flex items-center gap-2 shadow-sm disabled:opacity-50"
        >
          <Save className="w-4 h-4 text-accent" />
          {isSubmitting
            ? "Saving..."
            : initialProduct
            ? "Update Product"
            : "Publish Product"}
        </button>
      </div>

      {formError && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{formError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Core Fields */}
        <div className="lg:col-span-8 space-y-6">
          {/* General Information */}
          <div className="bg-white rounded-2xl border border-secondary p-6 shadow-sm space-y-4">
            <h3 className="font-serif text-base font-bold text-primary pb-2 border-b border-secondary">
              Product Overview
            </h3>

            <div className="space-y-1">
              <label className="text-xs font-bold text-charcoal">
                Product Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. Omani Royal Embroidered Kufi"
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-charcoal">
                  URL Slug <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-secondary rounded-lg font-mono focus:outline-none focus:border-primary"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-charcoal">
                  Category
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary cursor-pointer"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-charcoal">
                Subtitle / Craft Highlight
              </label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="e.g. Gold & Ivory Hand-Stitched Heirloom Edition"
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-charcoal">
                Full Description & Sunnah Context
              </label>
              <textarea
                rows={5}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2 text-xs bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary leading-relaxed"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-charcoal">
                Delivery Details
              </label>
              <input
                type="text"
                value={deliveryInfo}
                onChange={(e) => setDeliveryInfo(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          {/* Variants Configuration */}
          <div className="bg-white rounded-2xl border border-secondary p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-secondary">
              <h3 className="font-serif text-base font-bold text-primary flex items-center gap-2">
                <Layers className="w-4 h-4 text-accent" /> Product Variants
                (Sizes / Volumes)
              </h3>
              <button
                type="button"
                onClick={addVariant}
                className="text-xs font-bold text-primary hover:text-accent flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add Variant
              </button>
            </div>

            <div className="space-y-3">
              {variants.map((v) => (
                <div
                  key={v.id}
                  className="p-3.5 rounded-xl border border-secondary bg-secondary/20 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center text-xs"
                >
                  <div className="sm:col-span-4 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground">
                      Option Title
                    </span>
                    <input
                      type="text"
                      value={v.title}
                      onChange={(e) =>
                        updateVariant(v.id, "title", e.target.value)
                      }
                      placeholder="e.g. Size 58cm"
                      className="w-full px-2.5 py-1.5 bg-white border border-secondary rounded"
                    />
                  </div>

                  <div className="sm:col-span-3 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground">
                      Value
                    </span>
                    <input
                      type="text"
                      value={v.variant_value}
                      onChange={(e) =>
                        updateVariant(v.id, "variant_value", e.target.value)
                      }
                      placeholder="58cm / 6ml"
                      className="w-full px-2.5 py-1.5 bg-white border border-secondary rounded"
                    />
                  </div>

                  <div className="sm:col-span-2 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground">
                      + Price (PKR)
                    </span>
                    <input
                      type="number"
                      value={v.price_adjustment}
                      onChange={(e) =>
                        updateVariant(
                          v.id,
                          "price_adjustment",
                          Number(e.target.value)
                        )
                      }
                      className="w-full px-2.5 py-1.5 bg-white border border-secondary rounded"
                    />
                  </div>

                  <div className="sm:col-span-2 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground">
                      Stock
                    </span>
                    <input
                      type="number"
                      value={v.stock_quantity}
                      onChange={(e) =>
                        updateVariant(
                          v.id,
                          "stock_quantity",
                          Number(e.target.value)
                        )
                      }
                      className="w-full px-2.5 py-1.5 bg-white border border-secondary rounded"
                    />
                  </div>

                  <div className="sm:col-span-1 text-right pt-4 sm:pt-0">
                    <button
                      type="button"
                      onClick={() => removeVariant(v.id)}
                      className="p-1.5 text-muted-foreground hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Pricing, Inventory & Supabase Storage Media */}
        <div className="lg:col-span-4 space-y-6">
          {/* Product Images Uploader (Supabase Storage) */}
          <div className="bg-white rounded-2xl border border-secondary p-6 shadow-sm space-y-4">
            <h3 className="font-serif text-base font-bold text-primary pb-2 border-b border-secondary flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-accent" /> Product Images
            </h3>

            {/* File Dropzone / Picker */}
            <div
              onClick={() => !isUploading && fileInputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                if (!isUploading) handleFileUpload(e.dataTransfer.files);
              }}
              className="border-2 border-dashed border-[#D4B98A] hover:border-[#9C7A45] bg-[#FBF7F0]/70 hover:bg-[#FBF7F0] rounded-xl p-5 text-center cursor-pointer transition-all space-y-2"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                multiple
                onChange={(e) => handleFileUpload(e.target.files)}
                className="hidden"
              />
              {isUploading ? (
                <div className="flex flex-col items-center gap-2 py-2">
                  <Loader2 className="w-6 h-6 text-[#9C7A45] animate-spin" />
                  <span className="text-xs font-semibold text-[#9C7A45]">
                    Uploading to Supabase Storage...
                  </span>
                </div>
              ) : (
                <>
                  <div className="w-10 h-10 rounded-full bg-white border border-[#EFE4D2] flex items-center justify-center mx-auto text-[#9C7A45]">
                    <UploadCloud className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-bold text-[#242424]">
                    Click or Drag & Drop Product Photos
                  </p>
                  <p className="text-[11px] text-[#7A7568]">
                    JPG, PNG, WEBP up to 5MB each (Multiple supported)
                  </p>
                </>
              )}
            </div>

            {uploadError && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-[11px] flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{uploadError}</span>
              </div>
            )}

            {/* Uploaded Images Gallery */}
            {images.length > 0 && (
              <div className="grid grid-cols-2 gap-3 pt-1">
                {images.map((img) => (
                  <div
                    key={img.id}
                    className={`relative aspect-square rounded-xl overflow-hidden border-2 bg-[#FBF7F0] group ${
                      img.is_primary ? "border-[#9C7A45]" : "border-[#EFE4D2]"
                    }`}
                  >
                    <Image
                      src={img.image_url}
                      alt={img.alt_text || "Product image"}
                      fill
                      className="object-cover"
                    />
                    {img.is_primary && (
                      <span className="absolute top-1.5 left-1.5 bg-[#9C7A45] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase">
                        Primary
                      </span>
                    )}
                    <div className="absolute inset-x-0 bottom-0 bg-black/60 p-1.5 flex items-center justify-between opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        type="button"
                        onClick={() => handleSetPrimary(img.id)}
                        className="text-[10px] text-white hover:text-[#E2CBA0] flex items-center gap-1 font-semibold"
                        title="Set as primary image"
                      >
                        <Star
                          className={`w-3 h-3 ${
                            img.is_primary ? "fill-[#E2CBA0] text-[#E2CBA0]" : ""
                          }`}
                        />
                        Main
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(img)}
                        className="text-red-300 hover:text-red-500 p-0.5"
                        title="Remove image"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Optional Paste URL */}
            <div className="pt-2 border-t border-secondary space-y-1.5">
              <label className="text-[11px] font-semibold text-[#7A7568] flex items-center gap-1">
                <Link2 className="w-3 h-3" /> Or paste an external image URL
              </label>
              <div className="flex gap-1.5">
                <input
                  type="url"
                  value={manualImageUrl}
                  onChange={(e) => setManualImageUrl(e.target.value)}
                  placeholder="https://..."
                  className="flex-1 px-2.5 py-1.5 text-xs bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary"
                />
                <button
                  type="button"
                  onClick={handleAddManualUrl}
                  className="px-3 py-1.5 bg-secondary text-primary font-bold text-xs rounded-lg hover:bg-primary hover:text-white transition-colors"
                >
                  Add
                </button>
              </div>
            </div>
          </div>

          {/* Pricing & SKU */}
          <div className="bg-white rounded-2xl border border-secondary p-6 shadow-sm space-y-4">
            <h3 className="font-serif text-base font-bold text-primary pb-2 border-b border-secondary">
              Pricing & Inventory
            </h3>

            <div className="space-y-1">
              <label className="text-xs font-bold text-charcoal">
                Base Price in PKR <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                required
                value={basePrice}
                onChange={(e) => setBasePrice(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary font-bold"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-charcoal">
                Discount Sale Price in PKR (Optional)
              </label>
              <input
                type="number"
                value={salePrice}
                onChange={(e) => setSalePrice(e.target.value)}
                placeholder="Leave blank if not on sale"
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-charcoal">
                Master SKU
              </label>
              <input
                type="text"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-secondary rounded-lg font-mono"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="space-y-1">
                <label className="text-xs font-bold text-charcoal">Stock</label>
                <input
                  type="number"
                  value={stockQuantity}
                  onChange={(e) => setStockQuantity(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs bg-white border border-secondary rounded-lg"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-charcoal">
                  Low Stock Alert
                </label>
                <input
                  type="number"
                  value={lowStockThreshold}
                  onChange={(e) => setLowStockThreshold(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs bg-white border border-secondary rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Flags & Visibility */}
          <div className="bg-white rounded-2xl border border-secondary p-6 shadow-sm space-y-3">
            <h3 className="font-serif text-base font-bold text-primary pb-2 border-b border-secondary">
              Badges & Status
            </h3>

            <label className="flex items-center gap-3 cursor-pointer text-xs text-charcoal">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="rounded border-secondary text-primary h-4 w-4"
              />
              <span className="font-semibold">
                Published & Viewable on Store
              </span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer text-xs text-charcoal">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="rounded border-secondary text-primary h-4 w-4"
              />
              <span>Display on Homepage &ldquo;Featured Essentials&rdquo;</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer text-xs text-charcoal">
              <input
                type="checkbox"
                checked={isBestseller}
                onChange={(e) => setIsBestseller(e.target.checked)}
                className="rounded border-secondary text-primary h-4 w-4"
              />
              <span>Mark as &ldquo;Best Seller&rdquo;</span>
            </label>
          </div>
        </div>
      </div>
    </form>
  );
}
