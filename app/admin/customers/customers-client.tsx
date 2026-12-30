"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Users, Mail, Phone, MapPin, ShoppingBag } from "lucide-react";
import { Order } from "@/types/database";
import { formatPrice } from "@/lib/utils";

export function CustomersClient({ orders }: { orders: Order[] }) {
  const [search, setSearch] = useState("");

  // Aggregate unique customers from orders
  const customerMap = new Map<
    string,
    {
      name: string;
      phone: string;
      email?: string | null;
      city: string;
      orderCount: number;
      totalSpend: number;
      orders: Order[];
    }
  >();

  for (const ord of orders) {
    const key = ord.customer_phone || ord.customer_email || ord.customer_name;
    const existing = customerMap.get(key);
    if (existing) {
      existing.orderCount += 1;
      existing.totalSpend += Number(ord.total_amount);
      existing.orders.push(ord);
    } else {
      customerMap.set(key, {
        name: ord.customer_name,
        phone: ord.customer_phone,
        email: ord.customer_email,
        city: ord.city,
        orderCount: 1,
        totalSpend: Number(ord.total_amount),
        orders: [ord],
      });
    }
  }

  const customers = Array.from(customerMap.values());

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search) ||
      (c.email && c.email.toLowerCase().includes(search.toLowerCase())) ||
      c.city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-secondary shadow-sm">
        <div className="relative w-full sm:max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search patrons by name, phone, email, or city..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-secondary/30 border border-secondary rounded-lg focus:outline-none focus:border-primary"
          />
        </div>
        <span className="text-xs text-muted-foreground">
          Showing <strong>{filtered.length}</strong> registered patrons
        </span>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-2xl border border-secondary shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-secondary/40 text-charcoal font-bold uppercase tracking-wider text-[10px] border-b border-secondary">
              <tr>
                <th className="py-3 px-5">Patron</th>
                <th className="py-3 px-5">Contact Details</th>
                <th className="py-3 px-5">City</th>
                <th className="py-3 px-5">Orders</th>
                <th className="py-3 px-5">Total Spent</th>
                <th className="py-3 px-5 text-right">Latest Order</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary">
              {filtered.map((c, i) => {
                const latestOrder = c.orders[0];
                return (
                  <tr key={i} className="hover:bg-secondary/20 transition-colors">
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center">
                          {c.name.charAt(0)}
                        </div>
                        <span className="font-bold text-sm text-charcoal">
                          {c.name}
                        </span>
                      </div>
                    </td>

                    <td className="py-4 px-5 space-y-0.5">
                      <p className="font-semibold text-charcoal flex items-center gap-1.5">
                        <Phone className="w-3 h-3 text-accent" /> {c.phone}
                      </p>
                      {c.email && (
                        <p className="text-muted-foreground text-[11px] flex items-center gap-1.5">
                          <Mail className="w-3 h-3 text-accent" /> {c.email}
                        </p>
                      )}
                    </td>

                    <td className="py-4 px-5 text-charcoal font-medium">
                      {c.city}
                    </td>

                    <td className="py-4 px-5">
                      <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary font-bold text-xs">
                        {c.orderCount} orders
                      </span>
                    </td>

                    <td className="py-4 px-5 font-serif font-bold text-primary text-sm">
                      {formatPrice(c.totalSpend)}
                    </td>

                    <td className="py-4 px-5 text-right">
                      {latestOrder && (
                        <Link
                          href={`/admin/orders/${latestOrder.id}`}
                          className="text-xs font-bold text-primary hover:underline"
                        >
                          #{latestOrder.order_number} →
                        </Link>
                      )}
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

