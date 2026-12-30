"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  CheckCircle,
  XCircle,
  Star,
  Sparkles,
  AlertTriangle,
} from "lucide-react";
import { Product, Category } from "@/types/database";
import { formatPrice } from "@/lib/utils";
import { deleteProduct, saveProduct } from "@/lib/data/store-data";
import { ProductImagePlaceholder } from "@/components/common/image-placeholder";

export function ProductsListClient({
  initialProducts,
  categories,
}: {
  initialProducts: Product[];
  categories: Category[];
}) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const filtered = products.filter((p) => {
    const matchesSearch =
      search === "" ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      (p.sku && p.sku.toLowerCase().includes(search.toLowerCase()));
    const matchesCat =
      categoryFilter === "all" || p.category?.slug === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const handleDelete = async (id: string, title: string) => {
    if (confirm(`Are you sure you want to remove product "${title}"?`)) {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handleTogglePublish = async (product: Product) => {
    const updated = await saveProduct({
      ...product,
      is_published: !product.is_published,
    });
    setProducts((prev) =>
      prev.map((p) => (p.id === product.id ? { ...p, is_published: updated.is_published } : p))
    );
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-secondary shadow-sm">
        <div className="flex items-center gap-3 w-full sm:w-auto flex-1">
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title or SKU..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-secondary/30 border border-secondary rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="text-xs bg-secondary/30 border border-secondary rounded-lg px-3 py-2 text-charcoal font-medium cursor-pointer"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <Link
          href="/admin/products/new"
          className="w-full sm:w-auto px-4 py-2.5 bg-primary text-secondary font-bold text-xs uppercase tracking-wider rounded-lg hover:bg-primary-800 transition-colors flex items-center justify-center gap-1.5 shadow-sm"
        >
          <Plus className="w-4 h-4 text-accent" /> Add New Product
        </Link>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl border border-secondary shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-secondary/40 text-charcoal font-bold uppercase tracking-wider text-[10px] border-b border-secondary">
              <tr>
                <th className="py-3 px-4">Item</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">SKU</th>
                <th className="py-3 px-4">Price (PKR)</th>
                <th className="py-3 px-4">Stock</th>
                <th className="py-3 px-4">Badges</th>
                <th className="py-3 px-4">Published</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary">
              {filtered.map((prod) => {
                const img = prod.images?.[0]?.image_url || "";
                const isLowStock =
                  prod.stock_quantity <= prod.low_stock_threshold;

                return (
                  <tr key={prod.id} className="hover:bg-secondary/20 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-secondary border border-secondary shrink-0">
                          {img ? (
                            <Image
                              src={img}
                              alt={prod.title}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <ProductImagePlaceholder compact />
                          )}
                        </div>
                        <div className="overflow-hidden">
                          <p className="font-serif font-bold text-sm text-charcoal truncate max-w-xs">
                            {prod.title}
                          </p>
                          <p className="text-[11px] text-muted-foreground truncate">
                            {prod.subtitle || "Authentic Craft"}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4 font-semibold text-accent-700">
                      {prod.category?.name || "General"}
                    </td>

                    <td className="py-3 px-4 font-mono text-[11px] text-muted-foreground">
                      {prod.sku || "N/A"}
                    </td>

                    <td className="py-3 px-4 font-bold text-primary">
                      {prod.sale_price ? (
                        <div>
                          <span>{formatPrice(prod.sale_price)}</span>
                          <span className="block text-[10px] text-muted-foreground line-through">
                            {formatPrice(prod.base_price)}
                          </span>
                        </div>
                      ) : (
                        formatPrice(prod.base_price)
                      )}
                    </td>

                    <td className="py-3 px-4">
                      <span
                        className={`font-bold inline-flex items-center gap-1 ${
                          prod.stock_quantity === 0
                            ? "text-red-600"
                            : isLowStock
                            ? "text-amber-600"
                            : "text-emerald-700"
                        }`}
                      >
                        {isLowStock && <AlertTriangle className="w-3 h-3" />}
                        {prod.stock_quantity} units
                      </span>
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        {prod.is_featured && (
                          <span className="text-[10px] bg-accent/20 text-accent-700 font-bold px-1.5 py-0.5 rounded">
                            Featured
                          </span>
                        )}
                        {prod.is_bestseller && (
                          <span className="text-[10px] bg-primary text-secondary font-bold px-1.5 py-0.5 rounded">
                            Best Seller
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleTogglePublish(prod)}
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full transition-colors ${
                          prod.is_published
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {prod.is_published ? "Published" : "Draft"}
                      </button>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/products/${prod.id}/edit`}
                          className="p-1.5 text-charcoal/70 hover:text-primary transition-colors"
                          title="Edit Product"
                        >
                          <Edit2 className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(prod.id, prod.title)}
                          className="p-1.5 text-charcoal/70 hover:text-red-600 transition-colors"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

