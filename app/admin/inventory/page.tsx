"use client";

import React, { useState, useEffect } from "react";
import { AdminHeader } from "@/components/admin/admin-header";
import { InventoryManager } from "@/components/admin/inventory-manager";
import { getAllProductsAdmin } from "@/lib/data/store-data";
import { Product } from "@/types/database";

export default function AdminInventoryPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getAllProductsAdmin().then((data) => {
      setProducts(data);
      setIsLoading(false);
    });
  }, []);

  return (
    <div className="flex-1 flex flex-col">
      <AdminHeader title="Inventory Management & Stock Audit" />
      <main className="flex-1 p-6 sm:p-8 max-w-7xl w-full mx-auto">
        {isLoading ? (
          <div className="p-8 text-center text-xs text-muted-foreground">
            Loading inventory stock...
          </div>
        ) : (
          <InventoryManager initialProducts={products} />
        )}
      </main>
    </div>
  );
}
