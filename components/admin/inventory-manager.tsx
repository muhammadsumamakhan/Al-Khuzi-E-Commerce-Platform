"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Warehouse,
  AlertTriangle,
  CheckCircle,
  Plus,
  Minus,
  Search,
  Filter,
} from "lucide-react";
import { Product } from "@/types/database";
import { saveProduct } from "@/lib/data/store-data";
import { ProductImagePlaceholder } from "@/components/common/image-placeholder";

export function InventoryManager({
  initialProducts,
}: {
  initialProducts: Product[];
}) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [filter, setFilter] = useState<"all" | "low" | "out">("all");
  const [search, setSearch] = useState("");
  const [adjustingProduct, setAdjustingProduct] = useState<Product | null>(null);
  const [newStock, setNewStock] = useState<number>(0);
  const [adjustmentReason, setAdjustmentReason] = useState("");

  const filtered = products.filter((p) => {
    const matchesSearch =
      search === "" ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      (p.sku && p.sku.toLowerCase().includes(search.toLowerCase()));

    if (filter === "low") {
      return (
        matchesSearch &&
        p.stock_quantity > 0 &&
        p.stock_quantity <= p.low_stock_threshold
      );
    }
    if (filter === "out") {
      return matchesSearch && p.stock_quantity <= 0;
    }
    return matchesSearch;
  });

  const openAdjustModal = (p: Product) => {
    setAdjustingProduct(p);
    setNewStock(p.stock_quantity);
    setAdjustmentReason("Restock shipment from workshop");
  };

  const handleSaveStock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adjustingProduct) return;

    const updated = await saveProduct({
      ...adjustingProduct,
      stock_quantity: Number(newStock),
    });

    setProducts((prev) =>
      prev.map((p) =>
        p.id === adjustingProduct.id
          ? { ...p, stock_quantity: updated.stock_quantity }
          : p
      )
    );
    setAdjustingProduct(null);
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-secondary shadow-sm">
        <div className="relative w-full sm:max-w-xs">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title or SKU..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-secondary/30 border border-secondary rounded-lg"
          />
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              filter === "all"
                ? "bg-primary text-secondary"
                : "bg-secondary text-charcoal hover:bg-secondary-200"
            }`}
          >
            All Items ({products.length})
          </button>
          <button
            onClick={() => setFilter("low")}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 ${
              filter === "low"
                ? "bg-amber-600 text-white"
                : "bg-amber-50 text-amber-800 hover:bg-amber-100"
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" /> Low Stock
          </button>
          <button
            onClick={() => setFilter("out")}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              filter === "out"
                ? "bg-red-600 text-white"
                : "bg-red-50 text-red-800 hover:bg-red-100"
            }`}
          >
            Out of Stock
          </button>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-2xl border border-secondary shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-secondary/40 text-charcoal font-bold uppercase tracking-wider text-[10px] border-b border-secondary">
              <tr>
                <th className="py-3 px-5">Item</th>
                <th className="py-3 px-5">SKU</th>
                <th className="py-3 px-5">Category</th>
                <th className="py-3 px-5">Current Stock</th>
                <th className="py-3 px-5">Threshold</th>
                <th className="py-3 px-5">Inventory Status</th>
                <th className="py-3 px-5 text-right">Quick Stock Adjustment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary">
              {filtered.map((prod) => {
                const isOut = prod.stock_quantity <= 0;
                const isLow =
                  !isOut && prod.stock_quantity <= prod.low_stock_threshold;
                const img = prod.images?.[0]?.image_url || "";

                return (
                  <tr key={prod.id} className="hover:bg-secondary/20 transition-colors">
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-secondary shrink-0 border border-secondary">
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
                        <span className="font-serif font-bold text-sm text-charcoal">
                          {prod.title}
                        </span>
                      </div>
                    </td>

                    <td className="py-4 px-5 font-mono text-[11px] text-muted-foreground">
                      {prod.sku || "N/A"}
                    </td>

                    <td className="py-4 px-5 font-semibold text-accent-700">
                      {prod.category?.name || "General"}
                    </td>

                    <td className="py-4 px-5 font-serif font-bold text-sm text-primary">
                      {prod.stock_quantity} units
                    </td>

                    <td className="py-4 px-5 text-muted-foreground">
                      {prod.low_stock_threshold} units
                    </td>

                    <td className="py-4 px-5">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          isOut
                            ? "bg-red-100 text-red-800"
                            : isLow
                            ? "bg-amber-100 text-amber-800"
                            : "bg-emerald-100 text-emerald-800"
                        }`}
                      >
                        {isOut
                          ? "Out of Stock"
                          : isLow
                          ? "Low Stock Warning"
                          : "Healthy Stock"}
                      </span>
                    </td>

                    <td className="py-4 px-5 text-right">
                      <button
                        onClick={() => openAdjustModal(prod)}
                        className="px-3 py-1.5 bg-secondary text-primary font-bold text-xs rounded-lg hover:bg-primary hover:text-secondary transition-colors"
                      >
                        Adjust Stock
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stock Adjustment Modal */}
      {adjustingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-5 animate-in zoom-in-95">
            <h3 className="font-serif text-lg font-bold text-primary pb-3 border-b border-secondary">
              Adjust Inventory: {adjustingProduct.title}
            </h3>

            <div className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-charcoal">
                  New Quantity in Stock
                </label>
                <input
                  type="number"
                  min="0"
                  required
                  value={newStock}
                  onChange={(e) => setNewStock(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 text-sm font-bold border border-secondary rounded-lg"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-charcoal">
                  Adjustment Reason / Audit Note
                </label>
                <input
                  type="text"
                  required
                  value={adjustmentReason}
                  onChange={(e) => setAdjustmentReason(e.target.value)}
                  placeholder="e.g. Received new workshop batch, damaged unit discarded"
                  className="w-full px-3 py-2 border border-secondary rounded-lg"
                />
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-secondary">
                <button
                  type="button"
                  onClick={() => setAdjustingProduct(null)}
                  className="px-4 py-2 border border-secondary rounded-lg text-charcoal"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveStock}
                  className="px-5 py-2 bg-primary text-secondary font-bold rounded-lg hover:bg-primary-800"
                >
                  Confirm Adjustment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
