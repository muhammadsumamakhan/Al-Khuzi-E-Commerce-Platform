"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  PackageCheck,
  Check,
} from "lucide-react";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { useAuth } from "@/context/auth-context";
import { formatPrice } from "@/lib/utils";
import { getProducts } from "@/lib/data/store-data";
import { Product } from "@/types/database";
import { ProductImagePlaceholder } from "@/components/common/image-placeholder";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount, setIsCartOpen } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, profile, isAdmin, signOut } = useAuth();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  // Search state
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close search suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSearchDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Real-time search suggestions from live Supabase catalog
  useEffect(() => {
    const q = searchQuery.trim();
    if (!q) {
      setSearchResults([]);
      setShowSearchDropdown(false);
      return;
    }

    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const matches = await getProducts({ search: q, limit: 5 });
        if (!cancelled) {
          setSearchResults(matches);
          setShowSearchDropdown(matches.length > 0);
        }
      } catch {
        // Ignore transient search errors
      }
    }, 180);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [searchQuery]);

  // Close menus when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setShowSearchDropdown(false);
    setUserDropdownOpen(false);
    setShopDropdownOpen(false);
    setCategoriesDropdownOpen(false);
  }, [pathname]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setShowSearchDropdown(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFFFF] border-b border-[#EFE4D2] shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Left: Mobile Menu Button & AL-KHUZI Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-1.5 -ml-1.5 rounded-lg text-[#242424] hover:text-[#9C7A45] lg:hidden focus:outline-none"
            aria-label="Open mobile navigation"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            {/* Mosque Dome Emblem SVG */}
            <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] flex items-center justify-center shrink-0 border border-[#EFE4D2]">
              <svg
                viewBox="0 0 100 100"
                className="w-7 h-7 text-[#D4B98A]"
                fill="currentColor"
              >
                {/* Islamic Dome & Minaret Silhouette */}
                <path d="M50 10 C48 10 46 14 46 18 C46 22 48 24 50 25 C52 24 54 22 54 18 C54 14 52 10 50 10 Z" fill="#D4B98A" />
                <path d="M50 25 C35 30 25 45 25 60 L75 60 C75 45 65 30 50 25 Z" fill="#9C7A45" />
                <path d="M22 60 L78 60 L78 65 L22 65 Z" fill="#D4B98A" />
                <path d="M25 65 L75 65 L75 85 L25 85 Z" fill="#9C7A45" />
                {/* Three Arches */}
                <path d="M30 85 L30 73 C30 70 33 68 36 68 C39 68 42 70 42 73 L42 85 Z" fill="#FFFFFF" />
                <path d="M44 85 L44 71 C44 67 47 65 50 65 C53 65 56 67 56 71 L56 85 Z" fill="#D4B98A" />
                <path d="M58 85 L58 73 C58 70 61 68 64 68 C67 68 70 70 70 73 L70 85 Z" fill="#FFFFFF" />
                <path d="M20 85 L80 85 L80 89 L20 89 Z" fill="#D4B98A" />
              </svg>
            </div>

            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-black tracking-[0.15em] text-[#9C7A45] group-hover:text-[#7A5D33] transition-colors leading-none">
                AL-KHUZI
              </span>
              <span className="text-[8px] sm:text-[9px] tracking-[0.22em] text-[#7A7568] font-semibold uppercase mt-1">
                Islamic Essentials • Timeless Elegance
              </span>
            </div>
          </Link>
        </div>

        {/* Center: Desktop Navigation Bar matching Reference */}
        <nav className="hidden lg:flex items-center gap-1.5 font-medium text-xs text-[#242424]">
          {/* Active Home Pill */}
          <Link
            href="/"
            className={`px-4 py-1.5 rounded-full font-semibold transition-all ${
              pathname === "/"
                ? "bg-[#9C7A45] text-white shadow-xs"
                : "text-[#242424] hover:text-[#9C7A45] hover:bg-black/5"
            }`}
          >
            Home
          </Link>

          {/* Shop with Dropdown */}
          <div
            className="relative py-1 group"
            onMouseEnter={() => setShopDropdownOpen(true)}
            onMouseLeave={() => setShopDropdownOpen(false)}
          >
            <Link
              href="/shop"
              className={`px-3.5 py-1.5 rounded-full flex items-center gap-1 hover:text-[#9C7A45] active:scale-95 transition-all ${
                pathname.startsWith("/shop")
                  ? "bg-[#9C7A45] text-white font-semibold shadow-2xs"
                  : ""
              }`}
            >
              <span>Shop</span>
              <ChevronDown className={`w-3 h-3 text-[#7A7568] transition-transform duration-200 ${shopDropdownOpen ? "rotate-180 text-[#9C7A45]" : ""}`} />
            </Link>

            {shopDropdownOpen && (
              <div className="absolute top-full left-0 pt-1.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="w-52 bg-white rounded-2xl shadow-xl border border-[#EFE4D2] py-2 text-xs">
                  <Link
                    href="/shop"
                    className="block px-4 py-2 hover:bg-[#FBF7F0] font-bold text-[#9C7A45] transition-colors"
                  >
                    All Collections
                  </Link>
                  <Link
                    href="/shop?sort=bestseller"
                    className="block px-4 py-2 hover:bg-[#FBF7F0] text-[#242424] transition-colors"
                  >
                    Best Sellers
                  </Link>
                  <Link
                    href="/shop?sort=newest"
                    className="block px-4 py-2 hover:bg-[#FBF7F0] text-[#242424] transition-colors"
                  >
                    New Arrivals
                  </Link>
                  <Link
                    href="/shop?sort=featured"
                    className="block px-4 py-2 hover:bg-[#FBF7F0] text-[#242424] transition-colors"
                  >
                    Signature Picks
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Categories with Dropdown */}
          <div
            className="relative py-1 group"
            onMouseEnter={() => setCategoriesDropdownOpen(true)}
            onMouseLeave={() => setCategoriesDropdownOpen(false)}
          >
            <button
              className="px-3.5 py-1.5 rounded-full flex items-center gap-1 hover:text-[#9C7A45] active:scale-95 transition-all focus:outline-none"
            >
              <span>Categories</span>
              <ChevronDown className={`w-3 h-3 text-[#7A7568] transition-transform duration-200 ${categoriesDropdownOpen ? "rotate-180 text-[#9C7A45]" : ""}`} />
            </button>

            {categoriesDropdownOpen && (
              <div className="absolute top-full left-0 pt-1.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="w-56 bg-white rounded-2xl shadow-xl border border-[#EFE4D2] py-2 text-xs">
                  <Link
                    href="/category/islamic-topi"
                    className="block px-4 py-2 hover:bg-[#FBF7F0] text-[#242424] font-medium transition-colors"
                  >
                    Islamic Topi / Kufi
                  </Link>
                  <Link
                    href="/category/tasbih"
                    className="block px-4 py-2 hover:bg-[#FBF7F0] text-[#242424] font-medium transition-colors"
                  >
                    Tasbih / Prayer Beads
                  </Link>
                  <Link
                    href="/category/attar"
                    className="block px-4 py-2 hover:bg-[#FBF7F0] text-[#242424] font-medium transition-colors"
                  >
                    Pure Attar / Perfume Oils
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* About */}
          <Link
            href="/contact#about"
            className="px-3 py-1.5 rounded-full hover:text-[#9C7A45] transition-colors"
          >
            About
          </Link>

          {/* Blog */}
          <Link
            href="/shop"
            className="px-3 py-1.5 rounded-full hover:text-[#9C7A45] transition-colors"
          >
            Blog
          </Link>

          {/* Contact */}
          <Link
            href="/contact"
            className="px-3 py-1.5 rounded-full hover:text-[#9C7A45] transition-colors"
          >
            Contact
          </Link>
        </nav>

        {/* Right: Pill Search Bar + Account + Wishlist + Cart (Matching Reference) */}
        <div className="flex items-center gap-3">
          {/* Rounded Pill Search Box */}
          <div ref={searchRef} className="relative hidden md:block w-48 lg:w-60">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => {
                  if (searchResults.length > 0) setShowSearchDropdown(true);
                }}
                placeholder="Search products..."
                className="w-full bg-white text-[#242424] placeholder:text-[#8C877D] text-xs pl-4 pr-9 py-2 rounded-full border border-[#EFE4D2] focus:outline-none focus:border-[#9C7A45] focus:ring-1 focus:ring-[#9C7A45] transition-all"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7A7568] hover:text-[#9C7A45]"
                aria-label="Search"
              >
                <Search className="w-3.5 h-3.5" />
              </button>
            </form>

            {/* Live Autocomplete Results Dropdown */}
            {showSearchDropdown && searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-[#EFE4D2] divide-y divide-[#F5EDE0] overflow-hidden z-50">
                <div className="p-2 bg-[#FFFFFF] text-[10px] font-bold uppercase tracking-wider text-[#7A7568] flex justify-between">
                  <span>Suggestions ({searchResults.length})</span>
                  <span className="text-[#9C7A45]">Press Enter</span>
                </div>
                {searchResults.map((item) => (
                  <Link
                    key={item.id}
                    href={`/product/${item.slug}`}
                    onClick={() => setShowSearchDropdown(false)}
                    className="flex items-center gap-2.5 p-2.5 hover:bg-[#FFFFFF] transition-colors"
                  >
                    <div className="relative w-9 h-9 rounded-md overflow-hidden bg-[#FFFFFF] shrink-0 border border-[#EFE4D2]">
                      {item.images?.[0]?.image_url ? (
                        <Image
                          src={item.images[0].image_url}
                          alt={item.title}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <ProductImagePlaceholder compact />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-[#242424] truncate">
                        {item.title}
                      </p>
                      <p className="text-[11px] font-bold text-[#9C7A45]">
                        {formatPrice(item.sale_price ?? item.base_price)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Account Icon with User Dropdown */}
          <div className="relative">
            <button
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              className="p-1.5 text-[#242424] hover:text-[#9C7A45] rounded-full hover:bg-black/5 transition-colors"
              aria-label="Account"
            >
              <User className="w-5 h-5" />
            </button>

            {userDropdownOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-[#EFE4D2] py-2 z-50 animate-in fade-in slide-in-from-top-1 text-xs">
                {user ? (
                  <>
                    <div className="px-4 py-2 border-b border-[#F5EDE0]">
                      <p className="font-bold text-[#242424] truncate">
                        {profile?.full_name || "Valued Patron"}
                      </p>
                      <p className="text-[10px] text-muted-foreground truncate">
                        {user.email}
                      </p>
                    </div>
                    <Link
                      href="/account"
                      className="flex items-center gap-2 px-4 py-2 hover:bg-[#FFFFFF] text-[#242424]"
                    >
                      <User className="w-3.5 h-3.5" />
                      <span>My Profile</span>
                    </Link>
                    <Link
                      href="/account/orders"
                      className="flex items-center gap-2 px-4 py-2 hover:bg-[#FFFFFF] text-[#242424]"
                    >
                      <PackageCheck className="w-3.5 h-3.5" />
                      <span>Order History</span>
                    </Link>
                    {isAdmin && (
                      <Link
                        href="/admin"
                        className="flex items-center gap-2 px-4 py-2 hover:bg-[#FFFFFF] text-[#D4B98A] font-bold"
                      >
                        <LayoutDashboard className="w-3.5 h-3.5" />
                        <span>Admin Dashboard</span>
                      </Link>
                    )}
                    <button
                      onClick={() => signOut()}
                      className="w-full flex items-center gap-2 px-4 py-2 hover:bg-red-50 text-red-600 text-left border-t border-[#F5EDE0]"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="block px-4 py-2 hover:bg-[#FFFFFF] font-semibold text-[#9C7A45]"
                    >
                      Customer Login
                    </Link>
                    <Link
                      href="/login?tab=signup"
                      className="block px-4 py-2 hover:bg-[#FFFFFF] text-[#242424]"
                    >
                      Create Account
                    </Link>
                    <Link
                      href="/admin"
                      className="block px-4 py-2 hover:bg-[#FFFFFF] text-[#D4B98A] font-semibold border-t border-[#F5EDE0]"
                    >
                      Admin SaaS Portal
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Wishlist Icon with Numbered Badge */}
          <Link
            href="/account/wishlist"
            className="p-1.5 text-[#242424] hover:text-[#9C7A45] rounded-full hover:bg-black/5 transition-colors relative"
            aria-label="Wishlist"
          >
            <Heart className="w-5 h-5" />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#9C7A45] text-white font-bold text-[9px] flex items-center justify-center">
              {wishlistCount}
            </span>
          </Link>

          {/* Shopping Cart Icon with Numbered Badge */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="p-1.5 text-[#242424] hover:text-[#9C7A45] rounded-full hover:bg-black/5 transition-colors relative"
            aria-label="Shopping Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#9C7A45] text-white font-bold text-[9px] flex items-center justify-center">
              {itemCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden animate-in fade-in">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-4/5 max-w-sm bg-[#FFFFFF] h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#EFE4D2]">
                <div className="flex flex-col">
                  <span className="font-serif text-xl font-bold tracking-wider text-[#9C7A45]">
                    AL-KHUZI
                  </span>
                  <span className="text-[8px] uppercase tracking-widest text-[#D4B98A] font-bold">
                    Islamic Essentials
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 rounded-lg text-[#242424] hover:bg-black/5"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Search */}
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full bg-white text-xs pl-3.5 pr-8 py-2 rounded-full border border-[#EFE4D2] focus:outline-none focus:border-[#9C7A45]"
                />
                <button
                  type="submit"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7A7568]"
                >
                  <Search className="w-3.5 h-3.5" />
                </button>
              </form>

              {/* Mobile Nav Links */}
              <div className="space-y-1 text-sm font-medium text-[#242424]">
                <Link
                  href="/"
                  className="block px-3 py-2 rounded-lg bg-[#9C7A45] text-white font-semibold"
                >
                  Home
                </Link>
                <Link
                  href="/shop"
                  className="block px-3 py-2 rounded-lg hover:bg-black/5"
                >
                  Shop All Products
                </Link>
                <div className="pl-3 py-1 space-y-1 text-xs text-[#7A7568]">
                  <Link
                    href="/category/islamic-topi"
                    className="block py-1 hover:text-[#9C7A45]"
                  >
                    • Islamic Topi
                  </Link>
                  <Link
                    href="/category/tasbih"
                    className="block py-1 hover:text-[#9C7A45]"
                  >
                    • Tasbih Beads
                  </Link>
                  <Link
                    href="/category/attar"
                    className="block py-1 hover:text-[#9C7A45]"
                  >
                    • Pure Attars
                  </Link>
                </div>
                <Link
                  href="/contact"
                  className="block px-3 py-2 rounded-lg hover:bg-black/5"
                >
                  About & Contact
                </Link>
                <Link
                  href="/#track-order"
                  className="block px-3 py-2 rounded-lg hover:bg-black/5"
                >
                  Track Order
                </Link>
                <Link
                  href="/admin"
                  className="block px-3 py-2 rounded-lg text-[#D4B98A] font-bold"
                >
                  Admin Portal
                </Link>
              </div>
            </div>

            <div className="pt-6 border-t border-[#EFE4D2] text-xs text-center text-[#7A7568]">
              <p>Free Delivery Across Pakistan</p>
              <p className="font-semibold text-[#9C7A45] mt-0.5">
                On Orders Above Rs. 3000
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
