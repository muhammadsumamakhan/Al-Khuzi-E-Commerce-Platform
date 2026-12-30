"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Search,
  Filter,
  Eye,
  Clock,
  CheckCircle2,
  Truck,
  RotateCcw,
  Ban,
  ArrowUpDown,
} from "lucide-react";
import { Order, OrderStatus } from "@/types/database";
import { formatPrice, formatDate } from "@/lib/utils";

const ALL_STATUSES: (OrderStatus | "All")[] = [
  "All",
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
  "Returned",
];

export function OrdersListClient({ initialOrders }: { initialOrders: Order[] }) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "All">("All");

  const filtered = orders.filter((o) => {
    const matchesSearch =
      search === "" ||
      o.order_number.toLowerCase().includes(search.toLowerCase()) ||
      o.customer_name.toLowerCase().includes(search.toLowerCase()) ||
      o.customer_phone.includes(search) ||
      o.city.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || o.order_status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Search & Status Tabs Filter */}
      <div className="bg-white p-5 rounded-2xl border border-secondary shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Order #, Customer Name, Phone, or City..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-secondary/30 border border-secondary rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          <p className="text-xs text-muted-foreground">
            Displaying <strong>{filtered.length}</strong> of {orders.length} orders
          </p>
        </div>

        {/* Status Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          {ALL_STATUSES.map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors font-semibold ${
                statusFilter === st
                  ? "bg-primary text-secondary"
                  : "bg-secondary/40 text-charcoal hover:bg-secondary"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-secondary shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-secondary/40 text-charcoal font-bold uppercase tracking-wider text-[10px] border-b border-secondary">
              <tr>
                <th className="py-3 px-5">Order #</th>
                <th className="py-3 px-5">Date</th>
                <th className="py-3 px-5">Patron</th>
                <th className="py-3 px-5">City</th>
                <th className="py-3 px-5">Total</th>
                <th className="py-3 px-5">Payment</th>
                <th className="py-3 px-5">Fulfillment Status</th>
                <th className="py-3 px-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary">
              {filtered.map((ord) => (
                <tr key={ord.id} className="hover:bg-secondary/20 transition-colors">
                  <td className="py-4 px-5 font-serif font-bold text-primary">
                    #{ord.order_number}
                  </td>
                  <td className="py-4 px-5 text-muted-foreground whitespace-nowrap">
                    {formatDate(ord.created_at)}
                  </td>
                  <td className="py-4 px-5">
                    <p className="font-bold text-charcoal">{ord.customer_name}</p>
                    <p className="text-[11px] text-muted-foreground">
                      {ord.customer_phone}
                    </p>
                  </td>
                  <td className="py-4 px-5 font-medium">{ord.city}</td>
                  <td className="py-4 px-5 font-bold text-primary">
                    {formatPrice(ord.total_amount)}
                  </td>
                  <td className="py-4 px-5">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                        ord.payment_status === "Paid"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {ord.payment_status} ({ord.payment_method})
                    </span>
                  </td>
                  <td className="py-4 px-5">
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                        ord.order_status === "Delivered"
                          ? "bg-emerald-100 text-emerald-800"
                          : ord.order_status === "Shipped"
                          ? "bg-blue-100 text-blue-800"
                          : ord.order_status === "Processing"
                          ? "bg-amber-100 text-amber-800"
                          : ord.order_status === "Cancelled"
                          ? "bg-red-100 text-red-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {ord.order_status}
                    </span>
                  </td>
                  <td className="py-4 px-5 text-right">
                    <Link
                      href={`/admin/orders/${ord.id}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-primary text-secondary rounded-lg font-bold text-[11px] hover:bg-primary-800 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" /> Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

