"use client";

import React, { useState, useEffect } from "react";
import { AdminHeader } from "@/components/admin/admin-header";
import { SettingsManager } from "@/components/admin/settings-manager";
import { getStoreSettings } from "@/lib/data/store-data";
import { StoreSettings } from "@/types/database";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStoreSettings().then((s) => {
      setSettings(s);
      setLoading(false);
    });
  }, []);

  return (
    <div className="flex-1 flex flex-col">
      <AdminHeader title="Website & Store Settings" />
      <main className="flex-1 p-6 sm:p-8 max-w-7xl w-full mx-auto">
        {loading || !settings ? (
          <div className="p-8 text-center text-xs text-muted-foreground">
            Loading settings...
          </div>
        ) : (
          <SettingsManager initialSettings={settings} />
        )}
      </main>
    </div>
  );
}
