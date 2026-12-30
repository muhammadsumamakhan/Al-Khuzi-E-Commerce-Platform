"use client";

import React, { useState } from "react";
import { Plus, Tag, Trash2, CheckCircle2, XCircle } from "lucide-react";
import { Coupon } from "@/types/database";
import { formatPrice, formatDate } from "@/lib/utils";
import { saveCoupon, deleteCoupon } from "@/lib/data/store-data";

export function CouponsManager({
  initialCoupons,
}: {
  initialCoupons: Coupon[];
}) {
  const [coupons, setCoupons] = useState<Coupon[]>(initialCoupons);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCode, setNewCode] = useState("");
  const [newType, setNewType] = useState<"percentage" | "fixed">("percentage");
  const [newValue, setNewValue] = useState<number>(10);
  const [newMinOrder, setNewMinOrder] = useState<number>(2000);
  const [newUsageLimit, setNewUsageLimit] = useState<number | string>(100);

  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode.trim()) return;

    const saved = await saveCoupon({
      code: newCode.toUpperCase().trim(),
      discount_type: newType,
      discount_value: Number(newValue),
      min_order_amount: Number(newMinOrder),
      usage_limit: newUsageLimit ? Number(newUsageLimit) : null,
      is_active: true,
    });

    setCoupons((prev) => [saved, ...prev]);
    setIsModalOpen(false);
    setNewCode("");
  };

  const handleDelete = async (id: string, code: string) => {
    if (confirm(`Are you sure you want to delete coupon code "${code}"?`)) {
      await deleteCoupon(id);
      setCoupons((prev) => prev.filter((c) => c.id !== id));
    }
  };

  const handleToggleActive = async (c: Coupon) => {
    const updated = await saveCoupon({
      ...c,
      is_active: !c.is_active,
    });
    setCoupons((prev) =>
      prev.map((item) => (item.id === c.id ? updated : item))
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex justify-between items-center bg-white p-5 rounded-2xl border border-secondary shadow-sm">
        <div>
          <h2 className="font-serif text-lg font-bold text-primary">
            Promotional Coupons
          </h2>
          <p className="text-xs text-muted-foreground">
            Create percentage discounts or flat PKR deductions for customer promotions.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-primary text-secondary rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 hover:bg-primary-800 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4 text-accent" /> Create Coupon
        </button>
      </div>

      {/* Coupons Table */}
      <div className="bg-white rounded-2xl border border-secondary shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-secondary/40 text-charcoal font-bold uppercase tracking-wider text-[10px] border-b border-secondary">
              <tr>
                <th className="py-3 px-5">Promo Code</th>
                <th className="py-3 px-5">Discount Type</th>
                <th className="py-3 px-5">Discount Value</th>
                <th className="py-3 px-5">Minimum Order</th>
                <th className="py-3 px-5">Usage Progress</th>
                <th className="py-3 px-5">Status</th>
                <th className="py-3 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary">
              {coupons.map((c) => (
                <tr key={c.id} className="hover:bg-secondary/20 transition-colors">
                  <td className="py-4 px-5">
                    <span className="font-mono font-bold text-sm text-primary bg-primary/5 px-2.5 py-1 rounded border border-primary/20">
                      {c.code}
                    </span>
                  </td>

                  <td className="py-4 px-5 font-semibold text-charcoal capitalize">
                    {c.discount_type === "percentage" ? "Percentage Off" : "Fixed PKR Off"}
                  </td>

                  <td className="py-4 px-5 font-bold text-primary text-sm">
                    {c.discount_type === "percentage"
                      ? `${c.discount_value}%`
                      : formatPrice(c.discount_value)}
                  </td>

                  <td className="py-4 px-5 text-muted-foreground">
                    {formatPrice(c.min_order_amount)}
                  </td>

                  <td className="py-4 px-5">
                    <span className="font-bold text-charcoal">
                      {c.times_used} / {c.usage_limit || "∞"} used
                    </span>
                  </td>

                  <td className="py-4 px-5">
                    <button
                      onClick={() => handleToggleActive(c)}
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full transition-colors ${
                        c.is_active
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {c.is_active ? "Active" : "Disabled"}
                    </button>
                  </td>

                  <td className="py-4 px-5 text-right">
                    <button
                      onClick={() => handleDelete(c.id, c.code)}
                      className="p-1.5 text-muted-foreground hover:text-red-600 transition-colors"
                      title="Delete Coupon"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Coupon Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-5 animate-in zoom-in-95">
            <h3 className="font-serif text-lg font-bold text-primary pb-3 border-b border-secondary flex items-center gap-2">
              <Tag className="w-4 h-4 text-accent" /> Create New Promo Code
            </h3>

            <div className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-charcoal">Coupon Code</label>
                <input
                  type="text"
                  required
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value.toUpperCase())}
                  placeholder="e.g. RAMADAN20"
                  className="w-full px-3 py-2 border border-secondary rounded-lg font-mono uppercase"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-charcoal">Discount Type</label>
                  <select
                    value={newType}
                    onChange={(e) =>
                      setNewType(e.target.value as "percentage" | "fixed")
                    }
                    className="w-full px-3 py-2 border border-secondary rounded-lg font-semibold"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed PKR (Flat)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-charcoal">Discount Amount</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={newValue}
                    onChange={(e) => setNewValue(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-secondary rounded-lg font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-charcoal">Min Order Spend</label>
                  <input
                    type="number"
                    value={newMinOrder}
                    onChange={(e) => setNewMinOrder(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-secondary rounded-lg"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-charcoal">Usage Limit</label>
                  <input
                    type="number"
                    value={newUsageLimit}
                    onChange={(e) => setNewUsageLimit(e.target.value)}
                    placeholder="e.g. 500"
                    className="w-full px-3 py-2 border border-secondary rounded-lg"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-secondary">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-secondary rounded-lg text-charcoal"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleCreateCoupon}
                  className="px-5 py-2 bg-primary text-secondary font-bold rounded-lg hover:bg-primary-800"
                >
                  Save Coupon
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
