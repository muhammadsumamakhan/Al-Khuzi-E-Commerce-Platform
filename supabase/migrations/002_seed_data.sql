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
