"use client";

import React from "react";
import { AuthProvider } from "@/context/auth-context";
import { CartProvider } from "@/context/cart-context";
import { WishlistProvider } from "@/context/wishlist-context";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { WhatsAppFloatingButton } from "@/components/common/whatsapp-button";
import { MobileBottomBar } from "@/components/layout/mobile-bottom-bar";
import { ScrollProgressBar } from "@/components/common/scroll-progress-bar";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <WishlistProvider>
        <CartProvider>
          <ScrollProgressBar />
          {children}
          <CartDrawer />
          {/* <WhatsAppFloatingButton /> */}
          <MobileBottomBar />
        </CartProvider>
      </WishlistProvider>
    </AuthProvider>
  );
}
