"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Truck,
  Sparkles,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ArrowRight,
  Heart,
} from "lucide-react";

export function Footer() {
  const [subscribed, setSubscribed] = React.useState(false);
  const [emailInput, setEmailInput] = React.useState("");
  return (
    <footer className="bg-primary text-secondary/90 border-t border-primary-800">
      {/* Trust & Sunnah Badges Bar */}
      <div className="border-b border-primary-800/80 bg-primary-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center text-accent shrink-0">
              <Sparkles className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h4 className="font-serif text-sm font-semibold text-white">
                Sunnah-Inspired
              </h4>
              <p className="text-xs text-secondary/70">Authentic Islamic heritage</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center text-accent shrink-0">
              <ShieldCheck className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h4 className="font-serif text-sm font-semibold text-white">
                100% Alcohol-Free
              </h4>
              <p className="text-xs text-secondary/70">Pure natural oils & attars</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center text-accent shrink-0">
              <Truck className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h4 className="font-serif text-sm font-semibold text-white">
                Nationwide Delivery
              </h4>
              <p className="text-xs text-secondary/70">Express dispatch across Pakistan</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center text-accent shrink-0">
              <span className="font-serif font-bold text-accent text-lg">COD</span>
            </div>
            <div>
              <h4 className="font-serif text-sm font-semibold text-white">
                Cash On Delivery
              </h4>
              <p className="text-xs text-secondary/70">Pay safely at your doorstep</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#FFFFFF] flex items-center justify-center shrink-0 border border-[#D4B98A]/30">
                <svg viewBox="0 0 100 100" className="w-6 h-6 text-[#D4B98A]" fill="currentColor">
                  <path d="M50 10 C48 10 46 14 46 18 C46 22 48 24 50 25 C52 24 54 22 54 18 C54 14 52 10 50 10 Z" fill="#D4B98A" />
                  <path d="M50 25 C35 30 25 45 25 60 L75 60 C75 45 65 30 50 25 Z" fill="#9C7A45" />
                  <path d="M22 60 L78 60 L78 65 L22 65 Z" fill="#D4B98A" />
                  <path d="M25 65 L75 65 L75 85 L25 85 Z" fill="#9C7A45" />
                  <path d="M30 85 L30 73 C30 70 33 68 36 68 C39 68 42 70 42 73 L42 85 Z" fill="#FFFFFF" />
                  <path d="M44 85 L44 71 C44 67 47 65 50 65 C53 65 56 67 56 71 L56 85 Z" fill="#D4B98A" />
                  <path d="M58 85 L58 73 C58 70 61 68 64 68 C67 68 70 70 70 73 L70 85 Z" fill="#FFFFFF" />
                  <path d="M20 85 L80 85 L80 89 L20 89 Z" fill="#D4B98A" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-[0.15em] text-white">
                  AL-KHUZI
                </span>
                <span className="text-[8px] uppercase tracking-[0.2em] text-[#D4B98A] font-semibold -mt-1">
                  Islamic Essentials • Timeless Elegance
                </span>
              </div>
            </div>
            <p className="text-sm text-secondary/75 leading-relaxed pr-4">
              AL-KHUZI is a premium international Islamic lifestyle brand dedicated to elevating your everyday worship. We craft timeless Omani kufis, natural fragrant wood tasbihs, and rare artisanal attar oils.
            </p>
            <div className="pt-2 text-xs text-accent font-serif tracking-widest">
              ELEVATE YOUR EVERYDAY SUNNAH.
            </div>
          </div>

          {/* Quick Categories */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-serif text-sm font-semibold text-accent tracking-wider uppercase">
              Collections
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/category/islamic-topi"
                  className="hover:text-accent transition-colors"
                >
                  Islamic Topi / Kufi
                </Link>
              </li>
              <li>
                <Link
                  href="/category/tasbih"
                  className="hover:text-accent transition-colors"
                >
                  Tasbih / Prayer Beads
                </Link>
              </li>
              <li>
                <Link
                  href="/category/attar"
                  className="hover:text-accent transition-colors"
                >
                  Pure Attar Perfumes
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-accent transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?sort=bestseller"
                  className="hover:text-accent transition-colors"
                >
                  Best Sellers
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service & Policies */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-serif text-sm font-semibold text-accent tracking-wider uppercase">
              Customer Care
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/policy/returns" className="hover:text-accent transition-colors">
                  Return & Exchange Policy
                </Link>
              </li>
              <li>
                <Link href="/policy/shipping" className="hover:text-accent transition-colors">
                  Shipping & Delivery
                </Link>
              </li>
              <li>
                <Link href="/policy/privacy" className="hover:text-accent transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/policy/terms" className="hover:text-accent transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/account/orders" className="hover:text-accent transition-colors">
                  Track Your Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-serif text-sm font-semibold text-accent tracking-wider uppercase">
              Stay Connected
            </h4>
            <p className="text-xs text-secondary/75">
              Subscribe to receive exclusive drops, seasonal Ramadan & Eid offers, and stories of Islamic craft.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-white/10 text-[#E2CBA0] text-xs font-semibold animate-in fade-in border border-[#D4B98A]/30">
                <Sparkles className="w-4 h-4 text-[#E2CBA0] shrink-0" />
                <span>JazakAllah Khair! You are subscribed to AL-KHUZI privileges.</span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (emailInput.trim()) setSubscribed(true);
                }}
                className="flex gap-2"
              >
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Enter your email address"
                  className="bg-primary-950/60 border border-primary-800 rounded-lg px-3.5 py-2 text-xs text-white placeholder-secondary/50 focus:outline-none focus:border-accent flex-1"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-accent text-primary font-bold text-xs rounded-lg hover:bg-accent-400 active:scale-95 transition-all shrink-0 flex items-center gap-1 shadow-sm"
                >
                  Join <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}

            <div className="space-y-2 pt-2 text-xs text-secondary/80">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                <span>MM Alam Road, Gulberg III, Lahore, Pakistan</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-accent shrink-0" />
                <span>+92 300 8472910</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-accent shrink-0" />
                <span>support@al-khuzi.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-800 bg-primary-950 py-4 px-4 text-center text-xs text-secondary/60">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} AL-KHUZI. All Rights Reserved. Crafted with devotion for the Ummah.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <Link href="/policy/privacy" className="hover:text-accent">
              Privacy
            </Link>
            <span>•</span>
            <Link href="/policy/terms" className="hover:text-accent">
              Terms
            </Link>
            <span>•</span>
            <Link href="/admin" className="hover:text-accent text-secondary/40">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
