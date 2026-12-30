-- ==============================================================================
-- AL-KHUZI PREMIUM ISLAMIC E-COMMERCE PLATFORM - COMPLETE DATABASE SCHEMA
-- Migration: 001_initial_schema.sql
-- ==============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ------------------------------------------------------------------------------
-- 1. PROFILES & ROLES
-- ------------------------------------------------------------------------------
CREATE TYPE user_role AS ENUM ('super_admin', 'admin', 'staff', 'customer');

CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    phone TEXT,
    avatar_url TEXT,
    role user_role DEFAULT 'customer' NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Admin roles mapping table for explicit permissions
CREATE TABLE IF NOT EXISTS public.admin_roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    role user_role NOT NULL,
    granted_by UUID REFERENCES public.profiles(id),
    permissions JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    CONSTRAINT unique_user_role UNIQUE(user_id, role)
);

-- ------------------------------------------------------------------------------
-- 2. CATEGORIES
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    image_url TEXT,
    display_order INT DEFAULT 0 NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ------------------------------------------------------------------------------
-- 3. PRODUCTS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    subtitle TEXT,
    description TEXT,
    specifications JSONB DEFAULT '{}'::jsonb,
    delivery_info TEXT,
    category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
    base_price NUMERIC(12, 2) NOT NULL CHECK (base_price >= 0),
    sale_price NUMERIC(12, 2) CHECK (sale_price IS NULL OR (sale_price >= 0 AND sale_price < base_price)),
    sku TEXT UNIQUE,
    stock_quantity INT DEFAULT 0 NOT NULL CHECK (stock_quantity >= 0),
    low_stock_threshold INT DEFAULT 5 NOT NULL,
    is_featured BOOLEAN DEFAULT FALSE NOT NULL,
    is_bestseller BOOLEAN DEFAULT FALSE NOT NULL,
    is_published BOOLEAN DEFAULT TRUE NOT NULL,
    views_count INT DEFAULT 0 NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ------------------------------------------------------------------------------
-- 4. PRODUCT IMAGES
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.product_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    alt_text TEXT,
    sort_order INT DEFAULT 0 NOT NULL,
    is_primary BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ------------------------------------------------------------------------------
-- 5. PRODUCT VARIANTS
-- Supports: Topi sizes (e.g., 54cm, 56cm, 58cm), Attar sizes (3ml, 6ml, 12ml), Tasbih beads/types
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.product_variants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
    title TEXT NOT NULL, -- e.g. "Size 56cm" or "12ml Crystal Bottle"
    variant_type TEXT NOT NULL, -- "size", "volume", "bead_count", etc.
    variant_value TEXT NOT NULL, -- "56cm", "12ml", "99 Beads"
    sku TEXT UNIQUE,
    price_adjustment NUMERIC(12, 2) DEFAULT 0.00 NOT NULL, -- added to or replacing product base price
    stock_quantity INT DEFAULT 0 NOT NULL CHECK (stock_quantity >= 0),
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ------------------------------------------------------------------------------
-- 6. CARTS & CART ITEMS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.carts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    session_id TEXT, -- For guest users
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    CONSTRAINT cart_owner_check CHECK (user_id IS NOT NULL OR session_id IS NOT NULL)
);

CREATE TABLE IF NOT EXISTS public.cart_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cart_id UUID NOT NULL REFERENCES public.carts(id) ON DELETE CASCADE,
    product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
    variant_id UUID REFERENCES public.product_variants(id) ON DELETE SET NULL,
    quantity INT DEFAULT 1 NOT NULL CHECK (quantity > 0),
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    CONSTRAINT unique_cart_item UNIQUE(cart_id, product_id, variant_id)
);

-- ------------------------------------------------------------------------------
-- 7. ADDRESSES
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.addresses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    title TEXT DEFAULT 'Home', -- Home, Office, etc.
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    address_line1 TEXT NOT NULL,
    address_line2 TEXT,
    city TEXT NOT NULL,
    province TEXT,
    postal_code TEXT,
    country TEXT DEFAULT 'Pakistan' NOT NULL,
    is_default BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ------------------------------------------------------------------------------
-- 8. COUPONS & USAGES
-- ------------------------------------------------------------------------------
CREATE TYPE coupon_type AS ENUM ('percentage', 'fixed');

CREATE TABLE IF NOT EXISTS public.coupons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code TEXT UNIQUE NOT NULL,
    discount_type coupon_type NOT NULL,
    discount_value NUMERIC(12, 2) NOT NULL CHECK (discount_value > 0),
    min_order_amount NUMERIC(12, 2) DEFAULT 0.00 NOT NULL,
    max_discount_amount NUMERIC(12, 2),
    usage_limit INT,
    times_used INT DEFAULT 0 NOT NULL,
    start_date TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    expiry_date TIMESTAMPTZ,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS public.coupon_usages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    coupon_id UUID NOT NULL REFERENCES public.coupons(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    order_id UUID, -- linked to orders table
    discount_applied NUMERIC(12, 2) NOT NULL,
    used_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ------------------------------------------------------------------------------
-- 9. ORDERS & ORDER ITEMS
-- ------------------------------------------------------------------------------
CREATE TYPE order_status AS ENUM (
    'Pending',
    'Confirmed',
    'Processing',
    'Shipped',
    'Delivered',
    'Cancelled',
    'Returned'
);

CREATE TYPE payment_status AS ENUM (
    'Unpaid',
    'Paid',
    'Refunded'
);

CREATE TYPE payment_method AS ENUM (
    'cod',
    'bank_transfer'
);

CREATE TABLE IF NOT EXISTS public.orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_number TEXT UNIQUE NOT NULL, -- e.g. "AK-2026-1001"
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    
    -- Customer Contact
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    customer_email TEXT,
    
    -- Shipping Address
    shipping_address TEXT NOT NULL,
    city TEXT NOT NULL,
    postal_code TEXT,
    order_notes TEXT,
    
    -- Financials
    subtotal NUMERIC(12, 2) NOT NULL CHECK (subtotal >= 0),
    discount_amount NUMERIC(12, 2) DEFAULT 0.00 NOT NULL CHECK (discount_amount >= 0),
    shipping_fee NUMERIC(12, 2) DEFAULT 0.00 NOT NULL CHECK (shipping_fee >= 0),
    total_amount NUMERIC(12, 2) NOT NULL CHECK (total_amount >= 0),
    coupon_id UUID REFERENCES public.coupons(id) ON DELETE SET NULL,
    
    -- Status & Fulfillment
    order_status order_status DEFAULT 'Pending' NOT NULL,
    payment_status payment_status DEFAULT 'Unpaid' NOT NULL,
    payment_method payment_method DEFAULT 'cod' NOT NULL,
    tracking_number TEXT,
    courier_name TEXT,
    admin_notes TEXT,
    
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Add foreign key constraint to coupon_usages
ALTER TABLE public.coupon_usages 
    ADD CONSTRAINT fk_coupon_usages_order 
    FOREIGN KEY (order_id) REFERENCES public.orders(id) ON DELETE SET NULL;

CREATE TABLE IF NOT EXISTS public.order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    variant_id UUID REFERENCES public.product_variants(id) ON DELETE SET NULL,
    product_title TEXT NOT NULL,
    variant_title TEXT,
    product_sku TEXT,
    unit_price NUMERIC(12, 2) NOT NULL CHECK (unit_price >= 0),
    quantity INT DEFAULT 1 NOT NULL CHECK (quantity > 0),
    total_price NUMERIC(12, 2) NOT NULL CHECK (total_price >= 0),
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ------------------------------------------------------------------------------
-- 10. WISHLISTS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.wishlists (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    CONSTRAINT unique_user_wishlist UNIQUE(user_id)
);

CREATE TABLE IF NOT EXISTS public.wishlist_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    wishlist_id UUID NOT NULL REFERENCES public.wishlists(id) ON DELETE CASCADE,
    product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    CONSTRAINT unique_wishlist_product UNIQUE(wishlist_id, product_id)
);

-- ------------------------------------------------------------------------------
-- 11. REVIEWS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    author_name TEXT NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title TEXT,
    comment TEXT NOT NULL,
    is_verified_purchase BOOLEAN DEFAULT FALSE NOT NULL,
    is_approved BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ------------------------------------------------------------------------------
-- 12. INVENTORY MOVEMENTS (Stock Audit & History)
-- ------------------------------------------------------------------------------
CREATE TYPE inventory_movement_type AS ENUM (
    'initial_stock',
    'restock',
    'order_deduction',
    'order_cancellation_return',
    'manual_adjustment',
    'damage_loss'
);

CREATE TABLE IF NOT EXISTS public.inventory_movements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
    variant_id UUID REFERENCES public.product_variants(id) ON DELETE CASCADE,
    movement_type inventory_movement_type NOT NULL,
    quantity_change INT NOT NULL, -- positive for restock, negative for deduction
    previous_quantity INT NOT NULL,
    new_quantity INT NOT NULL,
    order_id UUID REFERENCES public.orders(id) ON DELETE SET NULL,
    notes TEXT,
    created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ------------------------------------------------------------------------------
-- 13. STORE SETTINGS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.store_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    store_name TEXT DEFAULT 'AL-KHUZI' NOT NULL,
    tagline TEXT DEFAULT 'Elevate Your Everyday Sunnah',
    logo_url TEXT,
    contact_email TEXT DEFAULT 'contact@al-khuzi.com',
    contact_phone TEXT DEFAULT '+92 300 1234567',
    whatsapp_number TEXT DEFAULT '923001234567',
    store_address TEXT DEFAULT 'Al-Khuzi Luxury Boutique, Lahore, Pakistan',
    shipping_fee NUMERIC(12, 2) DEFAULT 250.00 NOT NULL,
    free_shipping_threshold NUMERIC(12, 2) DEFAULT 3500.00 NOT NULL,
    announcement_text TEXT DEFAULT '✨ Complimentary Express Delivery on Orders Over PKR 3,500 | Pure & Sunnah-Inspired',
    announcement_enabled BOOLEAN DEFAULT TRUE NOT NULL,
    instagram_url TEXT DEFAULT 'https://instagram.com/alkhuzi',
    facebook_url TEXT DEFAULT 'https://facebook.com/alkhuzi',
    bank_name TEXT DEFAULT 'Meezan Bank (Islamic Banking)',
    bank_account_title TEXT DEFAULT 'AL-KHUZI TRADERS',
    bank_account_number TEXT DEFAULT '01010101010101',
    bank_iban TEXT DEFAULT 'PK00MEZN0000000101010101',
    return_policy TEXT DEFAULT 'We accept returns within 7 days of delivery for unworn items and unopened attar bottles. Damaged or defective items will be replaced immediately.',
    privacy_policy TEXT DEFAULT 'AL-KHUZI respects your privacy. We never sell or share your personal information with third parties.',
    terms_conditions TEXT DEFAULT 'All orders are subject to acceptance and stock availability. Prices are stated in Pakistani Rupees (PKR).',
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ------------------------------------------------------------------------------
-- INDEXES FOR MAXIMUM QUERY PERFORMANCE
-- ------------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_slug ON public.products(slug);
CREATE INDEX IF NOT EXISTS idx_products_published ON public.products(is_published);
CREATE INDEX IF NOT EXISTS idx_products_featured ON public.products(is_featured);
CREATE INDEX IF NOT EXISTS idx_products_bestseller ON public.products(is_bestseller);
CREATE INDEX IF NOT EXISTS idx_product_images_product ON public.product_images(product_id);
CREATE INDEX IF NOT EXISTS idx_product_variants_product ON public.product_variants(product_id);
CREATE INDEX IF NOT EXISTS idx_orders_user ON public.orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON public.orders(order_status);
CREATE INDEX IF NOT EXISTS idx_orders_number ON public.orders(order_number);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON public.order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_cart_items_cart ON public.cart_items(cart_id);
CREATE INDEX IF NOT EXISTS idx_wishlist_items_wishlist ON public.wishlist_items(wishlist_id);
CREATE INDEX IF NOT EXISTS idx_reviews_product ON public.reviews(product_id);
CREATE INDEX IF NOT EXISTS idx_inventory_product ON public.inventory_movements(product_id);

-- ------------------------------------------------------------------------------
-- AUTOMATIC updated_at TRIGGER FUNCTION
-- ------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();
CREATE TRIGGER set_categories_updated_at BEFORE UPDATE ON public.categories FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();
CREATE TRIGGER set_products_updated_at BEFORE UPDATE ON public.products FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();
CREATE TRIGGER set_product_variants_updated_at BEFORE UPDATE ON public.product_variants FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();
CREATE TRIGGER set_orders_updated_at BEFORE UPDATE ON public.orders FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();
CREATE TRIGGER set_addresses_updated_at BEFORE UPDATE ON public.addresses FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();
CREATE TRIGGER set_store_settings_updated_at BEFORE UPDATE ON public.store_settings FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();

-- ------------------------------------------------------------------------------
-- AUTH HOOK: AUTO-CREATE PROFILE ON SUPABASE SIGNUP
-- ------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name, role)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
        'customer'
    )
    ON CONFLICT (id) DO NOTHING;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- ------------------------------------------------------------------------------
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ------------------------------------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.carts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coupon_usages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlist_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory_movements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.store_settings ENABLE ROW LEVEL SECURITY;

-- Helper function to check if current auth user is admin or super_admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = auth.uid() AND role IN ('super_admin', 'admin', 'staff')
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Public can read active categories, published products, images, variants, approved reviews, store settings
CREATE POLICY "Public categories are viewable" ON public.categories FOR SELECT USING (is_active = TRUE OR public.is_admin());
CREATE POLICY "Public products are viewable" ON public.products FOR SELECT USING (is_published = TRUE OR public.is_admin());
CREATE POLICY "Product images are viewable" ON public.product_images FOR SELECT USING (TRUE);
CREATE POLICY "Product variants are viewable" ON public.product_variants FOR SELECT USING (is_active = TRUE OR public.is_admin());
CREATE POLICY "Reviews viewable by everyone" ON public.reviews FOR SELECT USING (is_approved = TRUE OR public.is_admin());
CREATE POLICY "Store settings viewable by everyone" ON public.store_settings FOR SELECT USING (TRUE);
CREATE POLICY "Active coupons viewable by customers" ON public.coupons FOR SELECT USING (is_active = TRUE OR public.is_admin());

-- Admin full access policies for catalog & settings
CREATE POLICY "Admins manage categories" ON public.categories FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage products" ON public.products FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage product images" ON public.product_images FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage product variants" ON public.product_variants FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage coupons" ON public.coupons FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage store settings" ON public.store_settings FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage inventory" ON public.inventory_movements FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage reviews" ON public.reviews FOR ALL USING (public.is_admin());

-- Profiles RLS
CREATE POLICY "Users can view and edit own profile" ON public.profiles FOR ALL USING (auth.uid() = id);
CREATE POLICY "Admins can view all profiles" ON public.profiles FOR SELECT USING (public.is_admin());

-- Orders RLS
CREATE POLICY "Users can view own orders" ON public.orders FOR SELECT USING (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "Customers can create orders" ON public.orders FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Admins can manage all orders" ON public.orders FOR ALL USING (public.is_admin());

-- Order items RLS
CREATE POLICY "Users can view own order items" ON public.order_items FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.orders WHERE orders.id = order_items.order_id AND (orders.user_id = auth.uid() OR public.is_admin()))
);
CREATE POLICY "Insert order items" ON public.order_items FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Admins manage order items" ON public.order_items FOR ALL USING (public.is_admin());

-- Addresses RLS
CREATE POLICY "Users manage own addresses" ON public.addresses FOR ALL USING (auth.uid() = user_id);

-- Wishlist RLS
CREATE POLICY "Users manage own wishlist" ON public.wishlists FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users manage own wishlist items" ON public.wishlist_items FOR ALL USING (
    EXISTS (SELECT 1 FROM public.wishlists WHERE wishlists.id = wishlist_items.wishlist_id AND wishlists.user_id = auth.uid())
);

-- Cart RLS
CREATE POLICY "Users manage own cart" ON public.carts FOR ALL USING (auth.uid() = user_id OR session_id IS NOT NULL);
CREATE POLICY "Users manage own cart items" ON public.cart_items FOR ALL USING (
    EXISTS (SELECT 1 FROM public.carts WHERE carts.id = cart_items.cart_id AND (carts.user_id = auth.uid() OR carts.session_id IS NOT NULL))
);

-- Reviews insertion
CREATE POLICY "Authenticated users can post reviews" ON public.reviews FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);



-- ==============================================================================
-- AL-KHUZI - SUPABASE STORAGE BUCKET & RLS POLICIES
-- Migration: 003_storage_buckets.sql
-- Run this in Supabase SQL Editor AFTER 001_initial_schema.sql
-- ==============================================================================

-- 1. Create public bucket for product & category images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'product-images',
    'product-images',
    true,
    5242880, -- 5 MB max per file
    ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
ON CONFLICT (id) DO UPDATE SET
    public = EXCLUDED.public,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

-- 2. Public read access so storefront visitors can view product & category photos
DROP POLICY IF EXISTS "Public can view product images" ON storage.objects;
CREATE POLICY "Public can view product images"
ON storage.objects FOR SELECT
USING (bucket_id = 'product-images');

-- 3. Admins can upload new images
DROP POLICY IF EXISTS "Admins can upload product images" ON storage.objects;
CREATE POLICY "Admins can upload product images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
    bucket_id = 'product-images'
    AND public.is_admin()
);

-- 4. Admins can update images
DROP POLICY IF EXISTS "Admins can update product images" ON storage.objects;
CREATE POLICY "Admins can update product images"
ON storage.objects FOR UPDATE
TO authenticated
USING (
    bucket_id = 'product-images'
    AND public.is_admin()
);

-- 5. Admins can delete images
DROP POLICY IF EXISTS "Admins can delete product images" ON storage.objects;
CREATE POLICY "Admins can delete product images"
ON storage.objects FOR DELETE
TO authenticated
USING (
    bucket_id = 'product-images'
    AND public.is_admin()
);


-- ==============================================================================
-- AL-KHUZI PREMIUM ISLAMIC E-COMMERCE PLATFORM - SEED DATA MIGRATION
-- Migration: 002_seed_data.sql
-- Note: No dummy product images are seeded. Upload your real product & category
-- images directly from the Admin Dashboard (/admin/products & /admin/categories).
-- ==============================================================================

-- 1. Insert Initial Store Settings
INSERT INTO public.store_settings (
    store_name,
    tagline,
    contact_email,
    contact_phone,
    whatsapp_number,
    store_address,
    shipping_fee,
    free_shipping_threshold,
    announcement_text,
    announcement_enabled,
    instagram_url,
    facebook_url,
    bank_name,
    bank_account_title,
    bank_account_number,
    bank_iban
) VALUES (
    'AL-KHUZI',
    'Elevate Your Everyday Sunnah',
    'support@alkhuzi.com',
    '+92 300 8472910',
    '923008472910',
    'AL-KHUZI Boutique, Gulberg III, Lahore, Pakistan',
    250.00,
    3000.00,
    'Free Delivery Across Pakistan on Orders Above Rs. 3000',
    TRUE,
    'https://instagram.com/alkhuzi.official',
    'https://facebook.com/alkhuzi.official',
    'Meezan Bank Limited',
    'AL-KHUZI ISLAMIC ESSENTIALS',
    '02010103984712',
    'PK44MEZN0002010103984712'
) ON CONFLICT DO NOTHING;

-- 2. Insert Initial Categories (Upload category cover images in /admin/categories)
INSERT INTO public.categories (id, name, slug, description, image_url, display_order, is_active)
VALUES
    ('c1111111-1111-1111-1111-111111111111', 'Islamic Topi', 'islamic-topi', 'Hand-stitched Omani kufis, Turkish fez, and breathable Madinah cotton prayer caps crafted for supreme comfort and dignity.', NULL, 1, TRUE),
    ('c2222222-2222-2222-2222-222222222222', 'Tasbih', 'tasbih', 'Artisanal 33 & 99-bead prayer rosaries handcrafted from authentic aged sandalwood, royal onyx, lapis lazuli, and olive wood.', NULL, 2, TRUE),
    ('c3333333-3333-3333-3333-333333333333', 'Attar', 'attar', 'Rare artisanal perfume oils distilled from pure Cambodian oudh, Taif rose, royal ambergris, and pristine white musk. 100% alcohol-free.', NULL, 3, TRUE)
ON CONFLICT (slug) DO UPDATE SET
    name = EXCLUDED.name,
    description = EXCLUDED.description;

-- 3. Insert Starter Products (Upload your real product images in /admin/products)
INSERT INTO public.products (
    id, title, slug, subtitle, description, specifications, delivery_info,
    category_id, base_price, sale_price, sku, stock_quantity, low_stock_threshold,
    is_featured, is_bestseller, is_published
) VALUES
-- Product 1: Topi
(
    'a1111111-1111-1111-1111-111111111111',
    'Omani Royal Embroidered Kufi',
    'omani-royal-embroidered-kufi',
    'Gold & Ivory Hand-Stitched Heirloom Edition',
    'The AL-KHUZI Omani Royal Kufi represents centuries of Gulf textile mastery. Meticulously handcrafted by master artisans using premium cotton blend fabric, this cap features intricate geometric gold and ivory threading that stands proud in structure yet remains comfortably breathable throughout extended prayers.',
    '{"Material": "100% Premium Egyptian Mercerized Cotton Blend", "Craft": "Intricate Hand Needlework & Raised Geometric Relief", "Origin": "Oman & Heritage Workshops", "Care": "Dry clean or gentle hand wash in cold water", "Structure": "Semi-rigid tailored crown that retains form"}',
    'Dispatched within 24 hours. Express 2-3 business days delivery across Pakistan via TCS/Leopard. Cash on Delivery available.',
    'c1111111-1111-1111-1111-111111111111',
    3499.00,
    2899.00,
    'AK-TOP-OMN-01',
    42,
    5,
    TRUE,
    TRUE,
    TRUE
),
-- Product 2: Topi
(
    'a2222222-2222-2222-2222-222222222222',
    'Madinah Heritage Cotton Prayer Cap',
    'madinah-heritage-cotton-prayer-cap',
    'Featherlight Breathable Open-Weave Sunnah Cap',
    'Crafted strictly according to traditional prophetic simplicity, the Madinah Heritage Cap is tailored from super-fine combed cotton with laser-precision lattice openwork for superior airflow during long Taraweeh and Tahajjud prayers.',
    '{"Material": "Combed Aegean Organic Cotton", "Weave": "Micro-perforated Honeycomb Sunnah Lattice", "Origin": "Madinah Munawwarah Inspired", "Care": "Machine washable gentle cycle"}',
    'Standard delivery 2-4 business days. Free shipping on orders over PKR 3,000.',
    'c1111111-1111-1111-1111-111111111111',
    1899.00,
    1499.00,
    'AK-TOP-MDN-02',
    65,
    10,
    FALSE,
    TRUE,
    TRUE
),
-- Product 3: Tasbih
(
    'a3333333-3333-3333-3333-333333333333',
    'Mysore Sandalwood 99-Bead Tasbih',
    'mysore-sandalwood-99-bead-tasbih',
    'Naturally Fragrant Aged Heartwood with Silk Tassel',
    'Carved from 40-year aged Indian Mysore Sandalwood heartwood, each 8mm bead releases an exquisite calming aroma with every dhikr stroke. Strung on high-tensile braided silk cord and finished with hand-tied thread tassel and engraved gold-plated AL-KHUZI seal.',
    '{"Bead Count": "99 Beads with 33-count Dividers & Master Minaret (Imam)", "Bead Size": "8mm Polished Spheres", "Wood Type": "Aged Santalum Album Heartwood", "Tassel": "100% Pure Spun Silk with Gold Accents"}',
    'Dispatched in luxury velvet keepsake gift box. Express delivery available.',
    'c2222222-2222-2222-2222-222222222222',
    4999.00,
    4299.00,
    'AK-TSB-SND-01',
    28,
    4,
    TRUE,
    TRUE,
    TRUE
),
-- Product 4: Tasbih
(
    'a4444444-4444-4444-4444-444444444444',
    'Royal Black Onyx & Silver 33-Bead Tasbih',
    'royal-black-onyx-silver-33-bead-tasbih',
    'Glossy Natural Gemstones with Sterling Silver Minaret',
    'A stunning pocket companion for daily remembrance. Handcrafted from heavy, glossy Grade-AAA natural Black Onyx spheres with intricate 925 sterling silver Ottoman filigree separator beads and engraved tassel.',
    '{"Bead Count": "33 Beads + 2 Micro-Separator Rings", "Bead Size": "10mm Heavy Polished Natural Agate Onyx", "Metal": "925 Sterling Silver Ottoman Filigree", "Weight": "Approx. 72 grams"}',
    'Delivered in rigid gold-foiled presentation box with authentication certificate.',
    'c2222222-2222-2222-2222-222222222222',
    3899.00,
    NULL,
    'AK-TSB-ONX-02',
    19,
    3,
    TRUE,
    FALSE,
    TRUE
),
-- Product 5: Attar
(
    'a5555555-5555-5555-5555-555555555555',
    'Dehn Al Oudh Royale',
    'dehn-al-oudh-royale',
    '15-Year Aged Vintage Cambodian Wild Agarwood Oil',
    'The pinnacle of Arabic perfumery. Pure, thick, and honeyed nectar hydro-distilled from mature wild Cambodian Aquilaria trees. Opens with deep smoky leathery woods, evolving into sublime sweet balsamic warmth that lingers on garments for over 48 hours. Completely pure and 100% alcohol-free.',
    '{"Concentration": "Pure Concentrated Perfume Oil (Attar)", "Alcohol Content": "0.0% Alcohol (Halal Certified)", "Longevity": "36-48 Hours on Skin & Fabric", "Sillage": "Commanding yet refined royal aura", "Notes": "Cambodian Oud, Leather, Warm Honey, Balsamic Amber"}',
    'Arrives in hand-cut crystal flacon cushioned in custom velvet wooden chest with crystal glass applicator rod.',
    'c3333333-3333-3333-3333-333333333333',
    7999.00,
    6499.00,
    'AK-ATR-OUD-01',
    15,
    3,
    TRUE,
    TRUE,
    TRUE
),
-- Product 6: Attar
(
    'a6666666-6666-6666-6666-666666666666',
    'Taif Rose & Royal White Musk',
    'taif-rose-royal-white-musk',
    'Handpicked Mountain Rose Petals with Silky Pure Musk',
    'Distilled from the morning blossoms of high-altitude Taif gardens blended seamlessly with crystalline White Musk. Crisp, soothing, ethereal, and uplifting. Perfect for daily wearing to the Masjid and everyday Sunnah fragrance.',
    '{"Concentration": "Pure Perfume Oil", "Alcohol Content": "0.0% Alcohol", "Longevity": "18-24 Hours", "Notes": "Taif Damask Rose, Silky White Musk, Light Cedarwood, Dewy Green Accents"}',
    'Complimentary velvet travel pouch included.',
    'c3333333-3333-3333-3333-333333333333',
    3999.00,
    3299.00,
    'AK-ATR-ROSE-02',
    34,
    5,
    TRUE,
    TRUE,
    TRUE
)
ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    base_price = EXCLUDED.base_price,
    sale_price = EXCLUDED.sale_price;

-- 4. Insert Product Variants
INSERT INTO public.product_variants (product_id, title, variant_type, variant_value, sku, price_adjustment, stock_quantity)
VALUES
('a1111111-1111-1111-1111-111111111111', 'Size 56 cm (Small)', 'size', '56cm', 'AK-TOP-OMN-56', 0.00, 15),
('a1111111-1111-1111-1111-111111111111', 'Size 58 cm (Medium)', 'size', '58cm', 'AK-TOP-OMN-58', 0.00, 18),
('a1111111-1111-1111-1111-111111111111', 'Size 60 cm (Large)', 'size', '60cm', 'AK-TOP-OMN-60', 100.00, 9),
('a2222222-2222-2222-2222-222222222222', 'Size Medium (57-58cm)', 'size', '58cm', 'AK-TOP-MDN-M', 0.00, 35),
('a2222222-2222-2222-2222-222222222222', 'Size Large (59-60cm)', 'size', '60cm', 'AK-TOP-MDN-L', 0.00, 30),
('a3333333-3333-3333-3333-333333333333', 'Gold Pure Silk Tassel', 'tassel', 'Gold Silk', 'AK-TSB-SND-GRN', 0.00, 18),
('a3333333-3333-3333-3333-333333333333', 'Royal Black & Gold Tassel', 'tassel', 'Black Gold', 'AK-TSB-SND-BLK', 200.00, 10),
('a5555555-5555-5555-5555-555555555555', '3ml (1/4 Tola) Crystal Flacon', 'volume', '3ml', 'AK-ATR-OUD-3ML', 0.00, 8),
('a5555555-5555-5555-5555-555555555555', '6ml (1/2 Tola) Crystal Flacon', 'volume', '6ml', 'AK-ATR-OUD-6ML', 5500.00, 5),
('a5555555-5555-5555-5555-555555555555', '12ml (1 Full Tola) Royal Flacon', 'volume', '12ml', 'AK-ATR-OUD-12ML', 11000.00, 2),
('a6666666-6666-6666-6666-666666666666', '6ml (1/2 Tola) Elegant Flacon', 'volume', '6ml', 'AK-ATR-ROSE-6ML', 0.00, 20),
('a6666666-6666-6666-6666-666666666666', '12ml (1 Full Tola) Royal Flacon', 'volume', '12ml', 'AK-ATR-ROSE-12ML', 2800.00, 14)
ON CONFLICT DO NOTHING;

-- 5. Insert Initial Coupons
INSERT INTO public.coupons (code, discount_type, discount_value, min_order_amount, usage_limit, is_active)
VALUES
    ('BISMILLAH10', 'percentage', 10.00, 2000.00, 500, TRUE),
    ('SUNNAH500', 'fixed', 500.00, 4000.00, 200, TRUE)
ON CONFLICT (code) DO NOTHING;

-- 6. Insert Customer Reviews
INSERT INTO public.reviews (product_id, author_name, rating, title, comment, is_verified_purchase, is_approved)
VALUES
(
    'a5555555-5555-5555-5555-555555555555',
    'Tariq Al-Hashmi',
    5,
    'Unsurpassed longevity and pure Cambodian depth',
    'I have collected high-grade oudhs for over a decade. The AL-KHUZI Dehn Al Oudh Royale has a honeyed, balsamic finish that smells like the sacred tranquility of the Haramayn. Easily lasts two full days on my thobe without a drop of harshness.',
    TRUE,
    TRUE
),
(
    'a1111111-1111-1111-1111-111111111111',
    'Zubair Ahmed',
    5,
    'Exceptional craftsmanship and structure',
    'The embroidery is raised and crisp, exact to the traditional Omani style. The sizing 58cm fits wonderfully and does not pinch the forehead during sujood. Highly recommended for Jumuah and Eid.',
    TRUE,
    TRUE
),
(
    'a3333333-3333-3333-3333-333333333333',
    'Dr. Bilal Mansoor',
    5,
    'Genuine sandalwood fragrance',
    'The soothing scent of natural sandalwood emanates every time I handle the tasbih. Beautiful silk tassel and excellent weight in hand. MashaAllah, a truly premium product.',
    TRUE,
    TRUE
)
ON CONFLICT DO NOTHING;
