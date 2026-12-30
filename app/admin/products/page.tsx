"use client";

import React, { useState, useEffect } from "react";
import { AdminHeader } from "@/components/admin/admin-header";
import { ProductsListClient } from "./products-list-client";
import { getAllProductsAdmin, getCategories } from "@/lib/data/store-data";
import { Product, Category } from "@/types/database";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getAllProductsAdmin(), getCategories()]).then(
      ([prods, cats]) => {
        setProducts(prods);
        setCategories(cats);
        setLoading(false);
      }
    );
  }, []);

  return (
    <div className="flex-1 flex flex-col">
      <AdminHeader title="Product Catalog Management" />
      <main className="flex-1 p-6 sm:p-8 max-w-7xl w-full mx-auto">
        {loading ? (
          <div className="p-8 text-center text-xs text-muted-foreground">
            Loading catalog...
          </div>
        ) : (
          <ProductsListClient
            initialProducts={products}
            categories={categories}
          />
        )}
      </main>
    </div>
  );
}
