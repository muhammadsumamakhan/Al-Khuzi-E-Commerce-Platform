"use client";

import React, { useState, useEffect } from "react";
import { AdminHeader } from "@/components/admin/admin-header";
import { CustomersClient } from "./customers-client";
import { getOrders } from "@/lib/data/store-data";
import { Order } from "@/types/database";

export default function AdminCustomersPage() {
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
      <AdminHeader title="Patrons & Customer Profiles" />
      <main className="flex-1 p-6 sm:p-8 max-w-7xl w-full mx-auto">
        {loading ? (
          <div className="p-8 text-center text-xs text-muted-foreground">
            Loading patron database...
          </div>
        ) : (
          <CustomersClient orders={orders} />
        )}
      </main>
    </div>
  );
}
