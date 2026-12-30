"use client";

import React from "react";
import Link from "next/link";
import { Store, Plus, Bell, Sparkles } from "lucide-react";

export function AdminHeader({ title = "Dashboard" }: { title?: string }) {
  return (
    <header className="bg-white border-b border-secondary px-6 py-4 flex items-center justify-between sticky top-0 z-30 shadow-sm">
      <div className="flex items-center gap-3">
        <h1 className="font-serif text-xl sm:text-2xl font-bold text-primary">
          {title}
        </h1>
        <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Store Live
        </span>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/admin/products/new"
          className="px-3.5 py-2 bg-primary text-secondary rounded-lg text-xs font-semibold hover:bg-primary-800 transition-colors flex items-center gap-1.5 shadow-sm"
        >
          <Plus className="w-3.5 h-3.5 text-accent" />
          <span className="hidden sm:inline">Add Product</span>
        </Link>

        <Link
          href="/"
          target="_blank"
          className="px-3.5 py-2 border border-secondary bg-secondary/30 text-charcoal rounded-lg text-xs font-semibold hover:bg-secondary transition-colors flex items-center gap-1.5"
        >
          <Store className="w-3.5 h-3.5 text-primary" />
          <span className="hidden sm:inline">Live Store</span>
        </Link>
      </div>
    </header>
  );
}

