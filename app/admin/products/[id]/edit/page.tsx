"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { AdminHeader } from "@/components/admin/admin-header";
import { ProductForm } from "@/components/admin/product-form";
import { getAllProductsAdmin, getCategories } from "@/lib/data/store-data";
import { Product, Category } from "@/types/database";

export default function EditProductPage() {
  const params = useParams();
  const id = params?.id as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      Promise.all([getAllProductsAdmin(), getCategories()]).then(
        ([prods, cats]) => {
          const found = prods.find((p) => p.id === id);
          if (found) setProduct(found);
          setCategories(cats);
          setLoading(false);
        }
      );
    }
  }, [id]);

  if (loading) {
    return (
      <div className="flex-1 flex flex-col">
        <AdminHeader title="Edit Product" />
        <div className="p-8 text-center text-xs text-muted-foreground">
          Loading product details...
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex-1 flex flex-col">
        <AdminHeader title="Product Not Found" />
        <div className="p-8 text-center text-xs text-red-600">
          Product was not found.
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      <AdminHeader title={`Edit: ${product.title}`} />
      <main className="flex-1 p-6 sm:p-8 max-w-7xl w-full mx-auto">
        <ProductForm initialProduct={product} categories={categories} />
      </main>
    </div>
  );
}
