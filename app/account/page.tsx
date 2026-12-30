"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  PackageCheck,
  Heart,
  MapPin,
  LogOut,
  ShieldCheck,
  ArrowRight,
  Clock,
  Sparkles,
} from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { useAuth } from "@/context/auth-context";
import { formatPrice } from "@/lib/utils";

export default function AccountPage() {
  const router = useRouter();
  const { user, profile, isAdmin, signOut } = useAuth();

  const [fullName, setFullName] = useState(profile?.full_name || "Tariq Al-Hashmi");
  const [phone, setPhone] = useState(profile?.phone || "+92 300 8472910");
  const [address, setAddress] = useState(
    "House 42, Street 7, Sector F-8/2, Islamabad"
  );
  const [isSaved, setIsSaved] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 w-full">
        {/* Header Breadcrumbs */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-accent font-semibold">
              Patron Portal
            </span>
            <h1 className="font-serif text-3xl font-bold text-primary mt-1">
              My Account
            </h1>
            <p className="text-xs text-charcoal/70">
              Welcome back, {profile?.full_name || user?.email || "Patron"}.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {isAdmin && (
              <Link
                href="/admin"
                className="px-4 py-2 bg-accent text-primary rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm hover:bg-accent-400 transition-colors"
              >
                <ShieldCheck className="w-4 h-4" /> Admin Dashboard
              </Link>
            )}
            <button
              onClick={() => {
                signOut();
                router.push("/");
              }}
              className="px-4 py-2 border border-secondary bg-white text-xs font-semibold text-charcoal hover:text-red-600 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Navigation Sidebar */}
          <aside className="lg:col-span-3 space-y-2">
            <div className="bg-white rounded-2xl border border-secondary p-4 space-y-1 shadow-sm">
              <Link
                href="/account"
                className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-primary text-secondary text-xs font-bold"
              >
                <span className="flex items-center gap-2">
                  <User className="w-4 h-4 text-accent" /> Profile & Address
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/account/orders"
                className="flex items-center justify-between px-3 py-2.5 rounded-xl text-charcoal hover:bg-secondary text-xs font-medium transition-colors"
              >
                <span className="flex items-center gap-2">
                  <PackageCheck className="w-4 h-4" /> Order History
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-muted-foreground" />
              </Link>
              <Link
                href="/account/wishlist"
                className="flex items-center justify-between px-3 py-2.5 rounded-xl text-charcoal hover:bg-secondary text-xs font-medium transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Heart className="w-4 h-4" /> My Wishlist
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-muted-foreground" />
              </Link>
            </div>
          </aside>

          {/* Right Content Area */}
          <div className="lg:col-span-9 space-y-8">
            {/* Profile Form */}
            <div className="bg-white rounded-2xl border border-secondary p-6 sm:p-8 shadow-sm space-y-6">
              <h2 className="font-serif text-lg font-bold text-primary pb-3 border-b border-secondary">
                Personal Information & Default Shipping
              </h2>

              {isSaved && (
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs">
                  Profile updated successfully.
                </div>
              )}

              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-charcoal">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-charcoal">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-xs font-bold text-charcoal">
                      Email Address
                    </label>
                    <input
                      type="email"
                      disabled
                      value={user?.email || "customer@al-khuzi.com"}
                      className="w-full px-3.5 py-2.5 text-xs bg-secondary/50 border border-secondary rounded-lg text-muted-foreground cursor-not-allowed"
                    />
                  </div>

                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-xs font-bold text-charcoal">
                      Default Delivery Address
                    </label>
                    <textarea
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-3.5 py-2 text-xs bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-primary text-secondary text-xs font-bold rounded-lg hover:bg-primary-800 transition-colors"
                >
                  Save Profile Changes
                </button>
              </form>
            </div>

            {/* Quick Orders Preview Card */}
            <div className="bg-white rounded-2xl border border-secondary p-6 sm:p-8 shadow-sm space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-secondary">
                <h2 className="font-serif text-lg font-bold text-primary">
                  Recent Orders
                </h2>
                <Link
                  href="/account/orders"
                  className="text-xs font-semibold text-accent-700 hover:text-primary transition-colors"
                >
                  View All Orders →
                </Link>
              </div>

              <div className="p-4 rounded-xl bg-secondary/20 border border-secondary flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-serif font-bold text-sm text-primary">
                      #AK-2026-1001
                    </span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">
                      Processing
                    </span>
                  </div>
                  <p className="text-xs text-charcoal/80">
                    Dehn Al Oudh Royale (3ml Flacon) × 1
                  </p>
                  <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3 text-accent" /> Track via TCS: TCS-928192841
                  </p>
                </div>

                <div className="text-right">
                  <span className="font-bold text-sm text-charcoal block">
                    {formatPrice(5999)}
                  </span>
                  <Link
                    href="/checkout/order-success/AK-2026-1001"
                    className="text-xs text-primary font-semibold hover:underline"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

