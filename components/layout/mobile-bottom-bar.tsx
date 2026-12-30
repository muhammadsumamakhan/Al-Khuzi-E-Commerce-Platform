"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Grid, Heart, ShoppingBag, User } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { useAuth } from "@/context/auth-context";

export function MobileBottomBar() {
  const pathname = usePathname();
  const { itemCount, setIsCartOpen } = useCart();
  const { wishlistCount } = useWishlist();
  const { user } = useAuth();

  // Don't show in admin dashboard
  if (pathname.startsWith("/admin")) return null;

  const navItems = [
    { label: "Home", href: "/", icon: Home },
    { label: "Catalog", href: "/shop", icon: Grid },
    {
      label: "Wishlist",
      href: "/account/wishlist",
      icon: Heart,
      badge: wishlistCount,
    },
    {
      label: "Account",
      href: user ? "/account" : "/login",
      icon: User,
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-secondary md:hidden py-1.5 px-3 shadow-lg">
      <div className="grid grid-cols-5 items-center">
        {navItems.slice(0, 2).map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 transition-colors ${
                isActive ? "text-primary font-bold" : "text-charcoal/70"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">{item.label}</span>
            </Link>
          );
        })}

        {/* Center Cart Button */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center justify-center -mt-4 group relative"
          aria-label="Open Shopping Bag"
        >
          <div className="w-12 h-12 rounded-full bg-primary text-secondary flex items-center justify-center shadow-gold group-hover:scale-105 active:scale-95 transition-all">
            <ShoppingBag className="w-5 h-5 text-accent" />
            {itemCount > 0 && (
              <span className="absolute top-0 right-1 w-4 h-4 rounded-full bg-accent text-primary font-bold text-[9px] flex items-center justify-center shadow">
                {itemCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-bold text-primary mt-0.5">Bag</span>
        </button>

        {navItems.slice(2).map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 transition-colors relative ${
                isActive ? "text-primary font-bold" : "text-charcoal/70"
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute -top-1 -right-2 w-3.5 h-3.5 rounded-full bg-accent text-primary font-bold text-[8px] flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-0.5">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

