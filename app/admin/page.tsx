"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Package,
  Users,
  AlertTriangle,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { AdminHeader } from "@/components/admin/admin-header";
import { getDashboardStats } from "@/lib/data/store-data";
import { formatPrice, formatDate } from "@/lib/utils";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats().then((data) => {
      setStats(data);
      setLoading(false);
    });
  }, []);

  if (loading || !stats) {
    return (
      <div className="flex-1 flex flex-col">
        <AdminHeader title="Executive Overview" />
        <div className="p-8 text-center text-xs text-muted-foreground">
          Loading metrics...
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      <AdminHeader title="Executive Overview" />

      <main className="flex-1 p-6 sm:p-8 space-y-8 max-w-7xl w-full mx-auto">
        {/* Low Stock Warning Banner if any items low */}
        {stats.lowStockCount > 0 && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-xs">
                  Inventory Alert: {stats.lowStockCount} Product(s) Running Low
                </h4>
                <p className="text-[11px] text-amber-800">
                  {stats.lowStockProducts.map((p: any) => p.title).join(", ")}
                </p>
              </div>
            </div>
            <Link
              href="/admin/inventory"
              className="px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-semibold shrink-0"
            >
              Restock Now
            </Link>
          </div>
        )}

        {/* 4 Primary KPI Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Revenue */}
          <div className="bg-white rounded-2xl border border-secondary p-5 shadow-sm space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Total Revenue
              </span>
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
            <div>
              <span className="font-serif text-2xl sm:text-3xl font-bold text-primary block">
                {formatPrice(stats.totalRevenue)}
              </span>
              <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1 mt-1">
                +18.4% from last month
              </span>
            </div>
          </div>

          {/* Total Orders */}
          <div className="bg-white rounded-2xl border border-secondary p-5 shadow-sm space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Total Orders
              </span>
              <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <ShoppingBag className="w-4 h-4" />
              </div>
            </div>
            <div>
              <span className="font-serif text-2xl sm:text-3xl font-bold text-primary block">
                {stats.totalOrders}
              </span>
              <span className="text-[11px] text-muted-foreground mt-1 block">
                {stats.pendingOrders} pending • {stats.processingOrders} in transit
              </span>
            </div>
          </div>

          {/* Active Products */}
          <div className="bg-white rounded-2xl border border-secondary p-5 shadow-sm space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Active Catalog
              </span>
              <div className="w-9 h-9 rounded-xl bg-accent/20 text-accent-700 flex items-center justify-center">
                <Package className="w-4 h-4" />
              </div>
            </div>
            <div>
              <span className="font-serif text-2xl sm:text-3xl font-bold text-primary block">
                {stats.totalProducts}
              </span>
              <span className="text-[11px] text-muted-foreground mt-1 block">
                3 categories • 14 variants
              </span>
            </div>
          </div>

          {/* Total Customers */}
          <div className="bg-white rounded-2xl border border-secondary p-5 shadow-sm space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Patron Accounts
              </span>
              <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
            </div>
            <div>
              <span className="font-serif text-2xl sm:text-3xl font-bold text-primary block">
                {stats.totalCustomers}
              </span>
              <span className="text-[11px] text-purple-600 font-semibold mt-1 block">
                Across Pakistan
              </span>
            </div>
          </div>
        </div>

        {/* Visual Revenue Progression Chart */}
        <div className="bg-white rounded-2xl border border-secondary p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="font-serif text-lg font-bold text-primary">
                Monthly Revenue Performance (PKR)
              </h2>
              <p className="text-xs text-muted-foreground">
                Six-month financial overview and volume progression.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-lg">
              <TrendingUp className="w-4 h-4" />
              Consistently Growing
            </div>
          </div>

          {/* Bar Chart Visualization */}
          <div className="pt-4 grid grid-cols-6 gap-3 sm:gap-6 items-end h-56 border-b border-secondary pb-4">
            {stats.monthlyRevenue.map((item: any) => {
              const maxRev = 450000;
              const heightPercent = Math.round((item.revenue / maxRev) * 100);
              return (
                <div key={item.month} className="flex flex-col items-center gap-2 h-full justify-end group">
                  <span className="text-[10px] font-bold text-charcoal opacity-0 group-hover:opacity-100 transition-opacity">
                    PKR {(item.revenue / 1000).toFixed(0)}k
                  </span>
                  <div
                    className="w-full max-w-[42px] bg-primary group-hover:bg-accent rounded-t-lg transition-all duration-300 relative shadow-sm"
                    style={{ height: `${heightPercent}%` }}
                  />
                  <span className="text-xs font-semibold text-muted-foreground">
                    {item.month}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Orders Table */}
        <div className="bg-white rounded-2xl border border-secondary shadow-sm overflow-hidden space-y-4">
          <div className="p-6 flex items-center justify-between border-b border-secondary">
            <div>
              <h2 className="font-serif text-lg font-bold text-primary">
                Recent Orders
              </h2>
              <p className="text-xs text-muted-foreground">
                Latest customer orders requiring fulfillment.
              </p>
            </div>
            <Link
              href="/admin/orders"
              className="text-xs font-bold text-accent-700 hover:text-primary transition-colors flex items-center gap-1"
            >
              View All Orders <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-secondary/40 text-charcoal font-bold uppercase tracking-wider text-[10px] border-b border-secondary">
                <tr>
                  <th className="py-3 px-6">Order ID</th>
                  <th className="py-3 px-6">Patron</th>
                  <th className="py-3 px-6">City</th>
                  <th className="py-3 px-6">Total Amount</th>
                  <th className="py-3 px-6">Order Status</th>
                  <th className="py-3 px-6">Payment</th>
                  <th className="py-3 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-secondary">
                {stats.recentOrders.map((ord: any) => (
                  <tr key={ord.id} className="hover:bg-secondary/20 transition-colors">
                    <td className="py-4 px-6 font-serif font-bold text-primary">
                      #{ord.order_number}
                    </td>
                    <td className="py-4 px-6 font-semibold text-charcoal">
                      {ord.customer_name}
                    </td>
                    <td className="py-4 px-6 text-muted-foreground">
                      {ord.city}
                    </td>
                    <td className="py-4 px-6 font-bold text-primary">
                      {formatPrice(ord.total_amount)}
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          ord.order_status === "Delivered"
                            ? "bg-emerald-100 text-emerald-800"
                            : ord.order_status === "Shipped"
                            ? "bg-blue-100 text-blue-800"
                            : ord.order_status === "Processing"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {ord.order_status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`text-[10px] font-semibold uppercase ${
                          ord.payment_status === "Paid"
                            ? "text-emerald-700"
                            : "text-amber-700"
                        }`}
                      >
                        {ord.payment_status} ({ord.payment_method})
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <Link
                        href={`/admin/orders/${ord.id}`}
                        className="text-xs font-bold text-primary hover:underline"
                      >
                        Manage →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
