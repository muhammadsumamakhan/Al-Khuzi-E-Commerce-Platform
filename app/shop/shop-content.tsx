"use client";

import React, { useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  SlidersHorizontal,
  X,
  Search,
  RotateCcw,
  Sparkles,
  ArrowUpDown,
} from "lucide-react";
import { Product, Category } from "@/types/database";
import { ProductCard } from "@/components/products/product-card";

export function ShopContent({
  initialProducts,
  categories,
  initialCategorySlug,
}: {
  initialProducts: Product[];
  categories: Category[];
  initialCategorySlug?: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("search") || ""
  );
  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialCategorySlug || searchParams.get("category") || "all"
  );
  const [sortBy, setSortBy] = useState<string>(
    searchParams.get("sort") || "newest"
  );
  const [priceRange, setPriceRange] = useState<number>(10000); // max price filter
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

  // Filtered & Sorted products computation
  const filteredProducts = useMemo(() => {
    let result = [...initialProducts];

    // Category filter
    if (selectedCategory && selectedCategory !== "all") {
      result = result.filter((p) => p.category?.slug === selectedCategory);
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          (p.subtitle && p.subtitle.toLowerCase().includes(q)) ||
          (p.description && p.description.toLowerCase().includes(q))
      );
    }

    // Price filter
    result = result.filter((p) => {
      const price = p.sale_price ?? p.base_price;
      return price <= priceRange;
    });

    // In-stock only
    if (inStockOnly) {
      result = result.filter((p) => p.stock_quantity > 0);
    }

    // Sorting
    if (sortBy === "price-asc") {
      result.sort(
        (a, b) => (a.sale_price ?? a.base_price) - (b.sale_price ?? b.base_price)
      );
    } else if (sortBy === "price-desc") {
      result.sort(
        (a, b) => (b.sale_price ?? b.base_price) - (a.sale_price ?? a.base_price)
      );
    } else if (sortBy === "bestseller") {
      result.sort((a, b) => (b.is_bestseller ? 1 : 0) - (a.is_bestseller ? 1 : 0));
    } else {
      // Newest
      result.sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    }

    return result;
  }, [
    initialProducts,
    selectedCategory,
    searchQuery,
    priceRange,
    inStockOnly,
    sortBy,
  ]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSortBy("newest");
    setPriceRange(10000);
    setInStockOnly(false);
  };

  const hasActiveFilters =
    searchQuery !== "" ||
    selectedCategory !== "all" ||
    sortBy !== "newest" ||
    priceRange < 10000 ||
    inStockOnly;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Top Banner / Heading */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-secondary">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-accent font-semibold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-accent" /> AL-KHUZI Catalog
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary mt-1">
            {selectedCategory !== "all"
              ? categories.find((c) => c.slug === selectedCategory)?.name ||
                "Collection"
              : "All Islamic Essentials"}
          </h1>
          <p className="text-xs sm:text-sm text-charcoal/70 mt-1">
            Showing {filteredProducts.length} premium products
          </p>
        </div>

        {/* Search & Sort Controls Bar */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search Bar */}
          <div className="relative min-w-[200px] flex-1 sm:flex-initial">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-secondary rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="relative flex items-center bg-white border border-secondary rounded-lg px-2.5 py-1.5">
            <ArrowUpDown className="w-3.5 h-3.5 text-muted-foreground mr-1.5" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs bg-transparent text-charcoal font-medium focus:outline-none cursor-pointer"
            >
              <option value="newest">Newest Arrivals</option>
              <option value="bestseller">Best Sellers</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="md:hidden flex items-center gap-1.5 px-3 py-2 bg-white border border-secondary rounded-lg text-xs font-semibold text-primary"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-accent" /> Filters
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6 items-start">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden md:block space-y-6">
          <div className="p-5 bg-white rounded-2xl border border-secondary space-y-6 sticky top-24">
            <div className="flex items-center justify-between pb-3 border-b border-secondary">
              <h3 className="font-serif text-base font-bold text-primary flex items-center gap-1.5">
                <SlidersHorizontal className="w-4 h-4 text-accent" /> Filters
              </h3>
              {hasActiveFilters && (
                <button
                  onClick={resetFilters}
                  className="text-[11px] text-accent-700 hover:text-primary font-semibold flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal">
                Category
              </h4>
              <div className="space-y-1">
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`w-full text-left text-xs px-2.5 py-1.5 rounded-md transition-colors flex items-center justify-between ${
                    selectedCategory === "all"
                      ? "bg-primary text-secondary font-bold"
                      : "text-charcoal/80 hover:bg-secondary"
                  }`}
                >
                  <span>All Categories</span>
                  <span>{initialProducts.length}</span>
                </button>
                {categories.map((c) => {
                  const count = initialProducts.filter(
                    (p) => p.category?.slug === c.slug
                  ).length;
                  return (
                    <button
                      key={c.id}
                      onClick={() => setSelectedCategory(c.slug)}
                      className={`w-full text-left text-xs px-2.5 py-1.5 rounded-md transition-colors flex items-center justify-between ${
                        selectedCategory === c.slug
                          ? "bg-primary text-secondary font-bold"
                          : "text-charcoal/80 hover:bg-secondary"
                      }`}
                    >
                      <span>{c.name}</span>
                      <span className="text-[10px] opacity-75">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Filter Slider */}
            <div className="space-y-2 pt-2 border-t border-secondary">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold uppercase tracking-wider text-charcoal">
                  Max Price
                </span>
                <span className="font-bold text-primary">
                  PKR {priceRange.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min="1000"
                max="10000"
                step="500"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-primary cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>PKR 1,000</span>
                <span>PKR 10,000</span>
              </div>
            </div>

            {/* Availability */}
            <div className="pt-2 border-t border-secondary">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-charcoal">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="rounded border-secondary text-primary focus:ring-primary h-4 w-4"
                />
                <span className="font-medium">In Stock Only</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="min-w-0">
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-secondary p-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-secondary mx-auto flex items-center justify-center text-primary">
                <Search className="w-8 h-8 text-primary/60" />
              </div>
              <h3 className="font-serif text-xl font-bold text-charcoal">
                No products match your criteria
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-sm mx-auto">
                Try widening your price range or clearing selected category filters.
              </p>
              <button
                onClick={resetFilters}
                className="px-6 py-2.5 bg-primary text-secondary text-xs font-semibold rounded-lg hover:bg-primary-800 transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative w-4/5 max-w-sm bg-white h-full shadow-2xl p-6 overflow-y-auto z-10 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-secondary">
              <h3 className="font-serif text-lg font-bold text-primary">
                Filter Products
              </h3>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-1 rounded-md text-charcoal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Categories */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal">
                Category
              </h4>
              <div className="space-y-1">
                <button
                  onClick={() => {
                    setSelectedCategory("all");
                    setMobileFilterOpen(false);
                  }}
                  className={`w-full text-left text-xs px-3 py-2 rounded-lg ${
                    selectedCategory === "all"
                      ? "bg-primary text-secondary font-bold"
                      : "text-charcoal hover:bg-secondary"
                  }`}
                >
                  All Categories
                </button>
                {categories.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      setSelectedCategory(c.slug);
                      setMobileFilterOpen(false);
                    }}
                    className={`w-full text-left text-xs px-3 py-2 rounded-lg ${
                      selectedCategory === c.slug
                        ? "bg-primary text-secondary font-bold"
                        : "text-charcoal hover:bg-secondary"
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="space-y-2 pt-2 border-t border-secondary">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold">Max Price</span>
                <span className="font-bold text-primary">
                  PKR {priceRange.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min="1000"
                max="10000"
                step="500"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-primary"
              />
            </div>

            {/* In stock */}
            <div className="pt-2 border-t border-secondary">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-charcoal">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="rounded border-secondary text-primary h-4 w-4"
                />
                <span>In Stock Only</span>
              </label>
            </div>

            <div className="pt-4 flex gap-2">
              <button
                onClick={() => {
                  resetFilters();
                  setMobileFilterOpen(false);
                }}
                className="flex-1 py-2.5 text-xs font-semibold text-charcoal border border-secondary rounded-lg"
              >
                Reset
              </button>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 py-2.5 text-xs font-semibold bg-primary text-secondary rounded-lg"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

