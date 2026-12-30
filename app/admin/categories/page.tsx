"use client";

import React, { useState, useEffect } from "react";
import { AdminHeader } from "@/components/admin/admin-header";
import { CategoriesManager } from "@/components/admin/categories-manager";
import { getCategories } from "@/lib/data/store-data";
import { Category } from "@/types/database";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCategories().then((cats) => {
      setCategories(cats);
      setLoading(false);
    });
  }, []);

  return (
    <div className="flex-1 flex flex-col">
      <AdminHeader title="Category Management" />
      <main className="flex-1 p-6 sm:p-8 max-w-7xl w-full mx-auto">
        {loading ? (
          <div className="p-8 text-center text-xs text-muted-foreground">
            Loading categories...
          </div>
        ) : (
          <CategoriesManager initialCategories={categories} />
        )}
      </main>
    </div>
  );
}
