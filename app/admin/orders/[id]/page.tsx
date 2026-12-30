"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { AdminHeader } from "@/components/admin/admin-header";
import { OrderDetailManager } from "@/components/admin/order-detail-manager";
import { getOrderById } from "@/lib/data/store-data";
import { Order } from "@/types/database";

export default function AdminOrderDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      getOrderById(id).then((ord) => {
        setOrder(ord);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) {
    return (
      <div className="flex-1 flex flex-col">
        <AdminHeader title="Order Details" />
        <div className="p-8 text-center text-xs text-muted-foreground">
          Loading order details...
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="flex-1 flex flex-col">
        <AdminHeader title="Order Not Found" />
        <div className="p-8 text-center text-xs text-red-600">
          Order was not found.
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      <AdminHeader title={`Fulfillment: #${order.order_number}`} />
      <main className="flex-1 p-6 sm:p-8 max-w-7xl w-full mx-auto">
        <OrderDetailManager initialOrder={order} />
      </main>
    </div>
  );
}
