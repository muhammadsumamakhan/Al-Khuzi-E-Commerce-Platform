"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  Lock,
  Mail,
  User,
  ArrowRight,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { useAuth } from "@/context/auth-context";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const { signIn, signUp, loginAsDemoAdmin, loginAsDemoCustomer, user } =
    useAuth();

  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const supabaseLive = isSupabaseConfigured();

  const handleForgotPassword = async () => {
    setError(null);
    setInfoMessage(null);
    if (!email.trim()) {
      setError("Please enter your email address first, then click Forgot Password.");
      return;
    }
    if (supabaseLive) {
      const supabase = createClient();
      const { error: resetErr } = await supabase.auth.resetPasswordForEmail(email.trim());
      if (resetErr) {
        setError(resetErr.message);
      } else {
        setInfoMessage("Password reset link sent to your email address.");
      }
    } else {
      setInfoMessage("Password reset link will be sent once Supabase is connected.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      if (isSignUp) {
        if (!fullName.trim()) {
          setError("Full name is required");
          setIsLoading(false);
          return;
        }
        const res = await signUp(email, password, fullName);
        if (res.error) {
          setError(res.error);
        } else {
          router.push("/account");
        }
      } else {
        const res = await signIn(email, password);
        if (res.error) {
          setError(res.error);
        } else {
          router.push("/account");
        }
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoAdmin = () => {
    loginAsDemoAdmin();
    router.push("/admin");
  };

  const handleDemoCustomer = () => {
    loginAsDemoCustomer();
    router.push("/account");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Header />

      <main className="flex-1 flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full bg-white rounded-3xl border border-secondary shadow-xl p-8 sm:p-10 space-y-6">
          {/* Header */}
          <div className="text-center space-y-2.5">
            <Image
              src="/images/al-khuzi-logo-gold.png"
              alt="AL-KHUZI"
              width={650}
              height={505}
              priority
              className="h-20 sm:h-24 w-auto mx-auto object-contain"
            />
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-primary">
              {isSignUp ? "Create an Account" : "Sign In to AL-KHUZI"}
            </h1>
            <p className="text-xs text-charcoal/70">
              {isSignUp
                ? "Join our fellowship of patrons and track your orders effortlessly."
                : "Welcome back. Manage your profile, wishlist, and order history."}
            </p>
          </div>

          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {infoMessage && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>{infoMessage}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div className="space-y-1">
                <label className="text-xs font-bold text-charcoal">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Tariq Al-Hashmi"
                    className="w-full pl-9 pr-3 py-2.5 text-xs bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-bold text-charcoal">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-9 pr-3 py-2.5 text-xs bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs">
                <label className="font-bold text-charcoal">Password</label>
                {!isSignUp && (
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-[11px] text-accent-700 hover:text-primary font-medium"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2.5 text-xs bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-primary text-secondary font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-primary-800 active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
            >
              {isLoading ? (
                "Please wait..."
              ) : isSignUp ? (
                "Create Account"
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Toggle Sign Up / Sign In */}
          <div className="text-center pt-2 border-t border-secondary">
            <button
              onClick={() => {
                setIsSignUp(!isSignUp);
                setError(null);
              }}
              className="text-xs text-charcoal/80 hover:text-primary font-medium"
            >
              {isSignUp ? (
                <span>
                  Already have an account?{" "}
                  <strong className="text-primary underline">Sign In</strong>
                </span>
              ) : (
                <span>
                  Don't have an account yet?{" "}
                  <strong className="text-primary underline">Register Now</strong>
                </span>
              )}
            </button>
          </div>

          {/* Instant Demo Login Buttons (only shown before Supabase is connected) */}
          {!supabaseLive && (
            <div className="pt-4 border-t border-secondary space-y-2.5">
              <p className="text-[11px] text-center text-muted-foreground uppercase tracking-widest font-semibold">
                Instant One-Click Demo Access
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleDemoCustomer}
                  className="py-2 px-3 rounded-lg bg-secondary text-primary font-semibold text-xs hover:bg-secondary-200 transition-colors"
                >
                  Sign In as Patron
                </button>
                <button
                  type="button"
                  onClick={handleDemoAdmin}
                  className="py-2 px-3 rounded-lg bg-accent/20 text-accent-700 font-bold text-xs hover:bg-accent/30 transition-colors flex items-center justify-center gap-1"
                >
                  <ShieldCheck className="w-3.5 h-3.5" /> Sign In as Admin
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

