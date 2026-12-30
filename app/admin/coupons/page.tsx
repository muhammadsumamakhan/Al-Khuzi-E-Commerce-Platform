"use client";

import React, { useState, useEffect } from "react";
import { AdminHeader } from "@/components/admin/admin-header";
import { CouponsManager } from "@/components/admin/coupons-manager";
import { getCoupons } from "@/lib/data/store-data";
import { Coupon } from "@/types/database";

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCoupons().then((cpns) => {
      setCoupons(cpns);
      setLoading(false);
    });
  }, []);

  return (
    <div className="flex-1 flex flex-col">
      <AdminHeader title="Discount Codes & Promotions" />
      <main className="flex-1 p-6 sm:p-8 max-w-7xl w-full mx-auto">
        {loading ? (
          <div className="p-8 text-center text-xs text-muted-foreground">
            Loading coupon data...
          </div>
        ) : (
          <CouponsManager initialCoupons={coupons} />
        )}
      </main>
    </div>
  );
}
