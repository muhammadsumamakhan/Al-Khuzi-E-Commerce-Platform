"use client";

import React from "react";
import { AuthProvider } from "@/context/auth-context";
import { CartProvider } from "@/context/cart-context";
import { WishlistProvider } from "@/context/wishlist-context";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { WhatsAppFloatingButton } from "@/components/common/whatsapp-button";
import { MobileBottomBar } from "@/components/layout/mobile-bottom-bar";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <WishlistProvider>
        <CartProvider>
          {children}
          <CartDrawer />
          {/* <WhatsAppFloatingButton /> */}
          <MobileBottomBar />
        </CartProvider>
      </WishlistProvider>
    </AuthProvider>
  );
}
