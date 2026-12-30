# AL-KHUZI – Premium Islamic E-Commerce Platform

Elevate Your Everyday Sunnah. **AL-KHUZI** is a full-featured, production-ready luxury Islamic e-commerce platform crafted with Next.js 15, TypeScript, Tailwind CSS, and Supabase PostgreSQL.

---

## 1. Brand Identity & Aesthetic

- **Brand Name**: AL-KHUZI
- **Aesthetic**: Premium Luxury Islamic Lifestyle
- **Color Palette**:
  - **Primary**: Deep Emerald Green (`#123C32`)
  - **Secondary**: Warm Ivory (`#F8F5ED`)
  - **Accent**: Premium Gold (`#C5A253`)
  - **Text**: Dark Charcoal (`#242424`)
  - **Background**: Soft Ivory / Pure White
- **Typography**:
  - Headings: Playfair Display / Cinzel (Classic Serif)
  - Body: Plus Jakarta Sans / Inter (Clean Modern Sans-Serif)
- **Product Range**:
  - **Islamic Topi / Kufi**: Hand-stitched Omani kufis, breathable Madinah cotton prayer caps.
  - **Tasbih**: Natural Mysore sandalwood, natural black onyx, sterling silver Ottoman filigree.
  - **Attar**: 100% pure alcohol-free artisanal Cambodian oudh, Taif rose, and royal white musk.

---

## 2. Technology Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router, Server Components & Server Actions)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict typing)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with custom Islamic luxury design tokens & `tailwindcss-animate`
- **Database & Auth**: [Supabase PostgreSQL](https://supabase.com/) with Row Level Security (RLS) & Supabase Auth
- **Icons**: [Lucide React](https://lucide.dev/)
- **Forms & Validation**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **State Management**: React Context (`CartContext`, `WishlistContext`, `AuthContext`) with localStorage persistence

---

## 3. Platform Architecture

```
Al-Khuzi/
├── app/
│   ├── (storefront)/
│   │   ├── page.tsx                           # Premium Homepage with Hero, Collections & Reviews
│   │   ├── shop/page.tsx                      # Catalog with filters, search, price slider & sorting
│   │   ├── category/[slug]/page.tsx           # Category showcase (Topi, Tasbih, Attar)
│   │   ├── product/[slug]/page.tsx            # PDP with gallery, variants, specs, reviews, JSON-LD
│   │   ├── cart/page.tsx                      # Persistent cart with free shipping meter & coupon
│   │   ├── checkout/page.tsx                  # Server-validated checkout (COD & Bank Transfer)
│   │   ├── checkout/order-success/[id]/page.tsx # Order confirmation with confetti & receipt print
│   │   ├── contact/page.tsx                   # Concierge contact & direct WhatsApp integration
│   │   └── policy/                            # Returns, Shipping, Privacy, Terms
│   ├── account/                               # Customer portal (Profile, Orders, Wishlist)
│   ├── login/page.tsx                         # Supabase Auth + One-click demo login
│   ├── admin/                                 # Secure SaaS Admin Dashboard
│   │   ├── page.tsx                           # Overview KPIs, Revenue chart & Recent orders
│   │   ├── products/                          # Product Catalog CRUD & Variants builder
│   │   ├── categories/                        # Category management
│   │   ├── orders/                            # Order tracking, fulfillment & invoices
│   │   ├── customers/                         # Patron profiles & order histories
│   │   ├── inventory/                         # Real-time stock audit & adjustments
│   │   ├── coupons/                           # Discount codes management & usage caps
│   │   └── settings/                          # Store settings, WhatsApp, shipping fees, policies
│   ├── sitemap.ts                             # Dynamic SEO sitemap
│   └── robots.ts                              # Crawler directives
├── components/
│   ├── layout/                                # Header, Footer, AnnouncementBar
│   ├── home/                                  # HeroSection, CategoryGrid, Features, Testimonials
│   ├── products/                              # ProductCard, ProductDetailView
│   ├── cart/                                  # CartDrawer (Slide-over)
│   ├── admin/                                 # AdminSidebar, AdminHeader, ProductForm, Managers
│   └── common/                                # WhatsAppFloatingButton, ContactForm
├── context/                                   # CartContext, WishlistContext, AuthContext
├── lib/
│   ├── supabase/                              # client.ts, server.ts, admin.ts
│   ├── data/                                  # store-data.ts (Data access layer with RLS fallback)
│   ├── mock-data.ts                           # Rich initial seed catalog
│   └── utils.ts                               # formatPrice (PKR), formatDate, generateOrderNumber
├── supabase/
│   └── migrations/
│       ├── 001_initial_schema.sql             # Full 18 tables, RLS policies, trigger functions
│       └── 002_seed_data.sql                  # Initial categories, products, variants, coupons
└── types/                                     # database.ts, cart.ts
```

---

## 4. Supabase Setup Guide

### Step 1: Create a Supabase Project
1. Go to [supabase.com](https://supabase.com/) and create a new project.
2. Choose your preferred region (e.g., Singapore or Frankfurt for optimal latency to Pakistan).

### Step 2: Run Database Migrations
1. In your Supabase Dashboard, navigate to the **SQL Editor**.
2. Open the file `supabase/migrations/001_initial_schema.sql` from this codebase, copy its entire contents, paste it into the SQL Editor, and click **Run**.
   - This creates all 18 relational tables: `profiles`, `categories`, `products`, `product_images`, `product_variants`, `carts`, `cart_items`, `orders`, `order_items`, `addresses`, `wishlists`, `wishlist_items`, `reviews`, `coupons`, `coupon_usages`, `inventory_movements`, `store_settings`, `admin_roles`.
   - It also enables Row Level Security (RLS) and sets up automatic triggers for `updated_at` and profile auto-creation on user signups.
3. Open `supabase/migrations/002_seed_data.sql`, paste it into the SQL Editor, and click **Run**.
   - This seeds the database with authentic AL-KHUZI categories (Islamic Topi, Tasbih, Attar), luxury products with variants, test coupons (`BISMILLAH10`, `SUNNAH500`), and verified reviews.

### Step 3: Configure Environment Variables
1. In your Supabase Dashboard, go to **Project Settings > API**.
2. Copy your **Project URL**, **anon public key**, and **service_role secret key**.
3. Create or update your `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_STORE_NAME=AL-KHUZI
NEXT_PUBLIC_CURRENCY=PKR
NEXT_PUBLIC_CURRENCY_SYMBOL=Rs.
NEXT_PUBLIC_WHATSAPP_NUMBER=923008472910
```

---

## 5. Admin Account Setup

To assign an admin role to a Supabase user:

1. Sign up on your storefront via `/login` using your desired admin email (e.g. `admin@al-khuzi.com`).
2. In your Supabase Dashboard **Table Editor > profiles**, find your user row and change `role` from `customer` to `super_admin` or `admin`.
3. Alternatively, run this SQL in the Supabase SQL Editor:
   ```sql
   UPDATE public.profiles
   SET role = 'super_admin'
   WHERE email = 'admin@al-khuzi.com';
   ```
4. **Instant Testing**: The application also features a built-in one-click **"Enter as Super Admin Demo"** button on the `/admin` login lockscreen and `/login` page for evaluation.

---

## 6. Local Development

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev

# 3. Open in browser
http://localhost:3000
# Admin portal:
http://localhost:3000/admin
```

---

## 7. Production Build & Deployment to Vercel

```bash
# Create an optimized production build
npm run build

# Start the production server locally
npm run start
```

### Deploying to Vercel:
1. Push your repository to GitHub.
2. In [vercel.com](https://vercel.com/), click **Add New Project** and select your `Al-Khuzi` repository.
3. In the **Environment Variables** section, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_APP_URL` (your custom domain or vercel URL)
   - `NEXT_PUBLIC_STORE_NAME` = `AL-KHUZI`
   - `NEXT_PUBLIC_CURRENCY` = `PKR`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` = `923008472910`
4. Click **Deploy**. Vercel will build and deploy the application with zero configuration.

---

## 8. Verification & Testing Checklist

- [x] **Brand Consistency**: AL-KHUZI used consistently across all pages, footers, headers, receipts, and admin portals.
- [x] **Homepage**: Announcement bar, header navigation, hero section ("Elevate Your Everyday Sunnah"), category cards, featured items, best sellers, testimonials, newsletter, and trust badges.
- [x] **Product Catalog**: Multi-attribute filtering (category, price range slider, in-stock only), sorting (newest, best seller, price low-to-high, price high-to-low), and live search.
- [x] **Product Detail Page**: Multi-angle image gallery, dynamic variant selectors (Topi sizes 56cm/58cm/60cm, Attar volumes 3ml/6ml/12ml, Tasbih tassels), stock indicator, quantity selector, specs accordion, customer reviews, direct WhatsApp inquiry, and JSON-LD structured data.
- [x] **Cart Engine**: Slide-over drawer + dedicated `/cart` page, coupon validation (`BISMILLAH10`, `SUNNAH500`), free shipping progress meter (PKR 3,500 threshold), and localStorage persistence.
- [x] **Checkout**: Form validation with Zod, Cash on Delivery (COD), Islamic Bank Transfer (Meezan Bank details), server-side price verification, and order creation.
- [x] **Order Confirmation**: Confetti celebration, order reference `#AK-2026-XXXX`, printable invoice, and WhatsApp share button.
- [x] **Customer Portal**: Sign in, sign up, profile management, order history with tracking consignment numbers, and saved wishlist.
- [x] **Admin Dashboard (`/admin`)**:
  - Overview: Total Revenue, Total Orders, Total Products, Patron Accounts, Low Stock alerts, and Revenue chart.
  - Products: CRUD, variants configuration, pricing, stock, badges, publish toggles.
  - Categories: Category CRUD with cover imagery and order sorting.
  - Orders: Filter by status, update fulfillment and payment statuses, assign courier tracking numbers (TCS/Leopard), and printable invoices.
  - Customers: Patron list, total spend, and order history.
  - Inventory: Real-time stock counts, low stock alerts, quick stock adjustment audit dialog.
  - Coupons: Promo code creation, percentage or fixed discount, usage limits and trackers.
  - Website Settings: WhatsApp number, store contact details, shipping rates, announcement bar, bank accounts, and policies.
- [x] **Zero TypeScript Errors**: Tested with `npm run build` producing a 100% clean production build.
- [x] **Zero Broken Routes**: All policies, contact pages, and category links are active and functional.

