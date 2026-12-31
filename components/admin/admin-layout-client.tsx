"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { useAuth } from "@/context/auth-context";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import {
  ShieldCheck,
  Store,
  Mail,
  Lock,
  AlertCircle,
  Loader2,
  LogOut,
} from "lucide-react";

export function AdminLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const {
    user,
    profile,
    isAdmin,
    isLoading,
    signIn,
    signOut,
    loginAsDemoAdmin,
  } = useAuth();

  const [email, setEmail] = useState("test@gmail.com");
  const [password, setPassword] = useState("test12345");
  const [authError, setAuthError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setSubmitting(true);

    // Allow shorthand "test@gmail" by normalizing to "test@gmail.com"
    const normalizedEmail =
      email.trim().toLowerCase() === "test@gmail"
        ? "test@gmail.com"
        : email.trim();

    try {
      const res = await signIn(normalizedEmail, password);
      if (res.error) {
        setAuthError(res.error);
      }
    } catch (err: any) {
      setAuthError(err?.message || "Sign in failed.");
    } finally {
      setSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFFFFF]">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-primary border-t-accent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-semibold text-charcoal">
            Verifying AL-KHUZI Security Credentials...
          </p>
        </div>
      </div>
    );
  }

  // If user is not admin, show direct Admin Sign-In Portal
  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#FBF7F0] via-white to-[#F5EDE0] p-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 text-charcoal shadow-2xl border border-[#EFE4D2] space-y-6">
          <div className="text-center space-y-2.5">
            <Image
              src="/images/al-khuzi-logo-gold.png"
              alt="AL-KHUZI"
              width={650}
              height={505}
              priority
              className="h-20 sm:h-24 w-auto mx-auto object-contain"
            />

            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#9C7A45]">
                Restricted Area
              </span>
              <h1 className="font-serif text-2xl font-bold text-[#242424]">
                AL-KHUZI Admin Portal
              </h1>
              <p className="text-xs text-[#7A7568]">
                Sign in with your administrator credentials to manage products,
                images, orders, and store settings.
              </p>
            </div>
          </div>

          {authError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          {isSupabaseConfigured() && user && !isAdmin && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs space-y-2">
              <p>
                Signed in as <strong>{user.email}</strong> (role:{" "}
                <code className="font-mono">{profile?.role || "customer"}</code>
                ). Sign out and log in with your admin account.
              </p>
              <button
                type="button"
                onClick={() => signOut()}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-red-700 hover:underline"
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out Current Account
              </button>
            </div>
          )}

          {/* Direct Admin Login Form */}
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-[#242424]">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7A7568]" />
                <input
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="test@gmail.com"
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-white border border-[#EFE4D2] rounded-xl focus:outline-none focus:border-[#9C7A45] focus:ring-1 focus:ring-[#9C7A45]"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-[#242424]">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7A7568]" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-white border border-[#EFE4D2] rounded-xl focus:outline-none focus:border-[#9C7A45] focus:ring-1 focus:ring-[#9C7A45]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 bg-gradient-to-r from-[#9C7A45] to-[#876838] hover:from-[#B5935A] hover:to-[#9C7A45] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Signing In...
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 text-[#E2CBA0]" /> Sign In to
                  Admin Dashboard
                </>
              )}
            </button>
          </form>

          {!isSupabaseConfigured() && (
            <button
              type="button"
              onClick={() => loginAsDemoAdmin()}
              className="w-full py-2.5 border border-[#EFE4D2] text-[#9C7A45] font-semibold text-xs rounded-xl hover:bg-[#FBF7F0] transition-colors"
            >
              Enter Demo Admin Mode
            </button>
          )}

          <div className="text-center pt-2 border-t border-[#EFE4D2]">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-[#7A7568] hover:text-[#9C7A45] font-medium"
            >
              <Store className="w-3.5 h-3.5" /> Return to Customer Storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-[#FFFFFF]">
      {/* SaaS Admin Sidebar */}
      <AdminSidebar />

      {/* Main Admin Content Canvas */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {children}
      </div>
    </div>
  );
}
