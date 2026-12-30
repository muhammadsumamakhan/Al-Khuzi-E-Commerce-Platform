"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { Profile, UserRole } from "@/types/database";

interface AuthContextType {
  user: any | null;
  profile: Profile | null;
  isAdmin: boolean;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  loginAsDemoAdmin: () => void;
  loginAsDemoCustomer: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_USER_STORAGE_KEY = "alkhuzi_demo_user_v1";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isSupabaseConfigured()) {
      // Clear any old demo session once live Supabase is connected
      try {
        localStorage.removeItem(DEMO_USER_STORAGE_KEY);
      } catch {}

      try {
        const supabase = createClient();
        supabase.auth.getUser().then(({ data: { user } }) => {
          if (user) {
            setUser(user);
            supabase
              .from("profiles")
              .select("*")
              .eq("id", user.id)
              .single()
              .then(({ data }) => {
                if (data) setProfile(data as Profile);
              });
          }
          setIsLoading(false);
        });

        const { data: listener } = supabase.auth.onAuthStateChange(
          async (_event, session) => {
            const currentUser = session?.user ?? null;
            setUser(currentUser);
            if (currentUser) {
              const { data } = await supabase
                .from("profiles")
                .select("*")
                .eq("id", currentUser.id)
                .single();
              if (data) setProfile(data as Profile);
            } else {
              setProfile(null);
            }
          }
        );

        return () => {
          listener.subscription.unsubscribe();
        };
      } catch (err) {
        console.warn("Supabase auth init exception:", err);
        setIsLoading(false);
      }
    } else {
      // Check if demo user is stored in localStorage (only when Supabase is not configured)
      try {
        const stored = localStorage.getItem(DEMO_USER_STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          setUser(parsed.user);
          setProfile(parsed.profile);
        }
      } catch (e) {
        console.warn("Error reading stored demo auth:", e);
      } finally {
        setIsLoading(false);
      }
    }
  }, []);

  const signIn = async (email: string, password: string) => {
    if (isSupabaseConfigured()) {
      try {
        const supabase = createClient();
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) return { error: error.message };
        if (data.user) {
          setUser(data.user);
          const { data: prof } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", data.user.id)
            .single();
          if (prof) setProfile(prof as Profile);
        }
        return {};
      } catch (err: any) {
        return { error: err.message || "Failed to sign in" };
      }
    }

    // Demo fallback for instant sign-in
    if (email.toLowerCase().includes("admin")) {
      loginAsDemoAdmin();
    } else {
      loginAsDemoCustomer();
    }
    return {};
  };

  const signUp = async (email: string, password: string, fullName: string) => {
    if (isSupabaseConfigured()) {
      try {
        const supabase = createClient();
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName },
          },
        });
        if (error) return { error: error.message };
        return {};
      } catch (err: any) {
        return { error: err.message || "Failed to create account" };
      }
    }

    // Demo signup
    const demoUser = {
      id: "usr-" + Date.now(),
      email,
    };
    const demoProfile: Profile = {
      id: demoUser.id,
      email,
      full_name: fullName,
      role: "customer",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setUser(demoUser);
    setProfile(demoProfile);
    localStorage.setItem(
      DEMO_USER_STORAGE_KEY,
      JSON.stringify({ user: demoUser, profile: demoProfile })
    );
    return {};
  };

  const signOut = async () => {
    if (isSupabaseConfigured()) {
      try {
        const supabase = createClient();
        await supabase.auth.signOut();
      } catch (e) {
        console.warn("Sign out error", e);
      }
    }
    setUser(null);
    setProfile(null);
    localStorage.removeItem(DEMO_USER_STORAGE_KEY);
  };

  const loginAsDemoAdmin = () => {
    const adminUser = {
      id: "admin-master-01",
      email: "admin@al-khuzi.com",
    };
    const adminProfile: Profile = {
      id: "admin-master-01",
      email: "admin@al-khuzi.com",
      full_name: "Master Administrator",
      role: "super_admin",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setUser(adminUser);
    setProfile(adminProfile);
    localStorage.setItem(
      DEMO_USER_STORAGE_KEY,
      JSON.stringify({ user: adminUser, profile: adminProfile })
    );
  };

  const loginAsDemoCustomer = () => {
    const custUser = {
      id: "cust-demo-01",
      email: "customer@al-khuzi.com",
    };
    const custProfile: Profile = {
      id: "cust-demo-01",
      email: "customer@al-khuzi.com",
      full_name: "Hamza Farooq",
      phone: "+92 321 4455667",
      role: "customer",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setUser(custUser);
    setProfile(custProfile);
    localStorage.setItem(
      DEMO_USER_STORAGE_KEY,
      JSON.stringify({ user: custUser, profile: custProfile })
    );
  };

  const isAdmin =
    profile?.role === "super_admin" ||
    profile?.role === "admin" ||
    profile?.role === "staff";

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isAdmin,
        isLoading,
        signIn,
        signUp,
        signOut,
        loginAsDemoAdmin,
        loginAsDemoCustomer,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

