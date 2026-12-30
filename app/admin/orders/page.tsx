"use client";

import React, { useState, useEffect } from "react";
import { AdminHeader } from "@/components/admin/admin-header";
import { OrdersListClient } from "./orders-list-client";
import { getOrders } from "@/lib/data/store-data";
import { Order } from "@/types/database";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrders().then((ords) => {
      setOrders(ords);
      setLoading(false);
    });
  }, []);

  return (
    <div className="flex-1 flex flex-col">
      <AdminHeader title="Order Management & Fulfillment" />
      <main className="flex-1 p-6 sm:p-8 max-w-7xl w-full mx-auto">
        {loading ? (
          <div className="p-8 text-center text-xs text-muted-foreground">
            Loading orders...
          </div>
        ) : (
          <OrdersListClient initialOrders={orders} />
        )}
      </main>
    </div>
  );
}
