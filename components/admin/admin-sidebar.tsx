"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Layers,
  ShoppingBag,
  Users,
  Warehouse,
  Tag,
  Settings,
  Store,
  LogOut,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/context/auth-context";

export function AdminSidebar() {
  const pathname = usePathname();
  const { profile, signOut } = useAuth();

  const navigation = [
    { name: "Overview", href: "/admin", icon: LayoutDashboard },
    { name: "Products", href: "/admin/products", icon: Package },
    { name: "Categories", href: "/admin/categories", icon: Layers },
    { name: "Orders", href: "/admin/orders", icon: ShoppingBag },
    { name: "Customers", href: "/admin/customers", icon: Users },
    { name: "Inventory", href: "/admin/inventory", icon: Warehouse },
    { name: "Coupons", href: "/admin/coupons", icon: Tag },
    { name: "Website Settings", href: "/admin/settings", icon: Settings },
  ];

  return (
    <aside className="w-64 bg-primary text-secondary flex flex-col shrink-0 border-r border-primary-800 min-h-screen">
      {/* Brand & Admin Badge */}
      <div className="px-5 py-4 border-b border-primary-800 flex items-center justify-between">
        <Link href="/admin" className="flex items-center gap-3 group">
          <Image
            src="/images/al-khuzi-logo-light.png"
            alt="AL-KHUZI"
            width={650}
            height={505}
            className="h-14 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
          />
          <span className="text-[9px] tracking-widest text-accent font-bold uppercase px-2 py-0.5 rounded-full border border-accent/35 bg-white/5">
            Admin
          </span>
        </Link>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <div className="text-[10px] uppercase font-bold tracking-wider text-secondary/50 px-3 py-2">
          Management
        </div>

        {navigation.map((item) => {
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? "bg-accent text-primary shadow-sm font-bold"
                  : "text-secondary/80 hover:bg-primary-800 hover:text-white"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon
                  className={`w-4 h-4 ${
                    isActive ? "text-primary" : "text-accent"
                  }`}
                />
                <span>{item.name}</span>
              </div>
              {isActive && <ChevronRight className="w-3.5 h-3.5 text-primary" />}
            </Link>
          );
        })}

        <div className="pt-4 border-t border-primary-800 my-4">
          <div className="text-[10px] uppercase font-bold tracking-wider text-secondary/50 px-3 py-2">
            Storefront
          </div>
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-secondary/80 hover:bg-primary-800 hover:text-white transition-all"
          >
            <Store className="w-4 h-4 text-accent" />
            <span>View Public Store</span>
          </Link>
        </div>
      </nav>

      {/* Admin User Card in Footer */}
      <div className="p-4 border-t border-primary-800 bg-primary-950/40">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-full bg-accent/20 text-accent font-bold text-xs flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-white truncate">
                {profile?.full_name || "Admin"}
              </p>
              <p className="text-[10px] text-accent-400 capitalize">
                {profile?.role || "Super Admin"}
              </p>
            </div>
          </div>

          <button
            onClick={() => signOut()}
            className="p-1.5 text-secondary/60 hover:text-red-400 transition-colors"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}

